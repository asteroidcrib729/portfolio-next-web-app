import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "@/components/sections/Projects";
import { projects } from "@/data/siteConfig";

describe("shipped project showcase", () => {
  it("highlights at least six external shipped repositories rather than portfolio self-cards", () => {
    expect(projects.length).toBeGreaterThanOrEqual(6);

    for (const project of projects) {
      expect(project.id).not.toMatch(/portfolio/i);
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/asteroidcrib729\//);
      if (project.demoUrl) {
        expect(project.demoUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("renders unique accessible link names and interactive category filtering", () => {
    render(<Projects />);

    expect(
      screen.getByRole("heading", { level: 3, name: "Havenfield Real Estate" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Smart Road Vision System (SRVS V4)" }),
    ).toBeInTheDocument();

    const aiFilter = screen.getByRole("button", { name: /AI \/ Systems/i });
    fireEvent.click(aiFilter);

    expect(aiFilter).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { level: 3, name: "Smart Road Vision System (SRVS V4)" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 3, name: "Havenfield Real Estate" }),
    ).not.toBeInTheDocument();
  });
});
