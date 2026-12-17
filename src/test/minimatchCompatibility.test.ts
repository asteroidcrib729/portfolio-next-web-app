// @vitest-environment node
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { ESLint } from "eslint";

const require = createRequire(import.meta.url);

function parseSemver(version: string) {
  const [major = 0, minor = 0, patch = 0] = version.split("-")[0].split(".").map(Number);
  return { major, minor, patch };
}

describe("lint matching dependency resolution and compatibility", () => {
  it("preserves callable legacy ESLint 9 contracts and modern TypeScript-ESLint resolution", () => {
    for (const consumer of [
      "eslint",
      "@eslint/config-array",
      "@eslint/eslintrc",
      "eslint-plugin-import",
      "eslint-plugin-jsx-a11y",
      "eslint-plugin-react",
    ]) {
      const consumerRequire = createRequire(require.resolve(consumer));
      const matcher = consumerRequire("minimatch");
      expect(typeof matcher, consumer).toBe("function");
      expect(matcher("src/app/page.tsx", "**/*.tsx"), consumer).toBe(true);
      expect(matcher("src/app/page.tsx", "**/*.ts"), consumer).toBe(false);
      expect(new matcher.Minimatch("**/*.tsx").match("src/app/page.tsx"), consumer).toBe(true);
      expect(matcher.makeRe("**/public/**").test("src/public/widget"), consumer).toBe(true);
      expect(matcher.makeRe("**/public/**").test("src/private/widget"), consumer).toBe(false);
    }

    const parserRequire = createRequire(require.resolve("@typescript-eslint/typescript-estree"));
    const parserMinimatch = parserRequire("minimatch");
    const parserPkg = parserRequire("minimatch/package.json") as { version: string };
    const { major, minor, patch } = parseSemver(parserPkg.version);
    expect(major).toBeGreaterThanOrEqual(11);
    if (major === 11) expect(minor > 0 || patch >= 13).toBe(true);
    expect(parserMinimatch.minimatch("src/app/page.tsx", "**/*.tsx")).toBe(true);
  });

  it("contains no legacy compatibility overrides or vulnerable minimatch lockfile entries", () => {
    const lock = JSON.parse(
      readFileSync(new URL("../../package-lock.json", import.meta.url), "utf8"),
    );

    const rootEntry = lock.packages["node_modules/minimatch"] as
      { link?: boolean; resolved?: string } | undefined;
    expect(rootEntry?.link).toBeUndefined();
    expect(rootEntry?.resolved).not.toBe("tooling/minimatch-compat");
    expect(lock.packages["node_modules/@portfolio/minimatch-engine"]).toBeUndefined();
    expect(lock.packages["tooling/minimatch-compat"]).toBeUndefined();
    expect(
      Object.keys(lock.packages).filter((path) => path.includes("tooling/minimatch-compat")),
    ).toEqual([]);

    const minimatchEntries = Object.entries(lock.packages as Record<string, { version?: string }>)
      .filter(
        ([key]) => key === "node_modules/minimatch" || key.endsWith("/node_modules/minimatch"),
      )
      .map(([key, entry]) => ({ key, version: entry.version ?? "" }));

    expect(minimatchEntries.length).toBeGreaterThan(0);
    for (const { key, version } of minimatchEntries) {
      const { major, minor, patch } = parseSemver(version);
      const safeV3 = major === 3 && (minor > 1 || (minor === 1 && patch >= 4));
      const safeV11Plus =
        major > 11 || (major === 11 && (minor > 0 || (minor === 0 && patch >= 13)));
      expect(safeV3 || safeV11Plus, `${key}@${version}`).toBe(true);
    }
  });

  it("bounds preprocessing amplification in a memory- and time-limited child", () => {
    const parserMinimatchPath = createRequire(
      require.resolve("@typescript-eslint/typescript-estree"),
    ).resolve("minimatch");

    const output = execFileSync(
      process.execPath,
      [
        "--max-old-space-size=128",
        "-e",
        "const { Minimatch } = require(process.argv[1]);" +
          'const bounded = new Minimatch(Array.from({ length: 3 }, (_, i) => "**/../segment" + i).join("/") + "/file.ts", { optimizationLevel: 2, braceExpandMax: 16 });' +
          'const oversizedPattern = Array.from({ length: 24 }, (_, i) => "**/../segment" + i).join("/") + "/file.ts";' +
          "let rejected = null;" +
          "try { new Minimatch(oversizedPattern, { optimizationLevel: 2, braceExpandMax: 16 }); } " +
          "catch (error) { rejected = { name: error.name, message: error.message }; }" +
          "console.log(JSON.stringify({ boundedCount: bounded.globParts.length, rejected }));",
        parserMinimatchPath,
      ],
      {
        cwd: fileURLToPath(new URL("../../", import.meta.url)),
        encoding: "utf8",
        timeout: 5_000,
      },
    );
    const result = JSON.parse(output) as {
      boundedCount: number;
      rejected: { name: string; message: string } | null;
    };
    expect(result.boundedCount).toBeGreaterThan(0);
    expect(result.boundedCount).toBeLessThanOrEqual(16);
    expect(result.rejected).toEqual({
      name: "RangeError",
      message: expect.stringContaining("too many patterns"),
    });
  });

  it("still enforces import boundaries and React/accessibility rules with glob options", async () => {
    const linter = new ESLint({
      overrideConfigFile: true,
      overrideConfig: {
        files: ["**/*.jsx"],
        languageOptions: {
          ecmaVersion: "latest",
          sourceType: "module",
          parserOptions: { ecmaFeatures: { jsx: true } },
        },
        plugins: {
          import: require("eslint-plugin-import"),
          react: require("eslint-plugin-react"),
          "jsx-a11y": require("eslint-plugin-jsx-a11y"),
        },
        settings: { react: { version: "19.3.1" } },
        rules: {
          "import/no-internal-modules": ["error", { forbid: ["**/private/**"] }],
          "react/jsx-pascal-case": ["error", { ignore: ["Allowed_*"] }],
          "jsx-a11y/label-has-associated-control": [
            "error",
            { controlComponents: ["Form*"], assert: "nesting" },
          ],
        },
      },
    });
    const [result] = await linter.lintText(
      'import allowed from "./public/widget";\n' +
        'import denied from "./private/widget";\n' +
        "export const Example = () => <>" +
        "<Allowed_component /><Bad_component />" +
        "<label>Name<FormInput /></label><label>Name<Thing /></label>" +
        "</>;",
      { filePath: "lint-canary.jsx" },
    );
    expect(result.messages.map((message) => message.ruleId).sort()).toEqual([
      "import/no-internal-modules",
      "jsx-a11y/label-has-associated-control",
      "react/jsx-pascal-case",
    ]);
    expect(result.fatalErrorCount).toBe(0);
  }, 15_000);
});
