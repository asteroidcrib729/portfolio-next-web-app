import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import ResumePage from "@/app/resume/page";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: ComponentProps<"a">) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("resume page", () => {
  it("renders structured HTML resume content alongside prominent PDF controls", async () => {
    render(<ResumePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /software engineering resume/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Download PDF/i })).toHaveAttribute(
      "download",
      "Faraz-Hussain-Resume.pdf",
    );
    expect(screen.getByRole("link", { name: /Open PDF/i })).toHaveAttribute("target", "_blank");

    expect(screen.getByText(/Tech Venture Solution/i)).toBeInTheDocument();
    expect(screen.getByText(/Grow Intern/i)).toBeInTheDocument();
    expect(screen.getByText(/Mohammad Ali Jinnah University \(MAJU\)/i)).toBeInTheDocument();
    expect(screen.getByText(/CGPA: 3\.7/i)).toBeInTheDocument();
    expect(screen.getByTitle(/Faraz Hussain software engineering resume/i)).toBeInTheDocument();

    const results = await axe.run(document.body, {
      iframes: false,
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
      rules: {
        "color-contrast": { enabled: false },
      },
    });

    expect(results.violations).toEqual([]);
  }, 15_000);
});
