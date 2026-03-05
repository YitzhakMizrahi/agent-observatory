import { render, screen } from "@testing-library/react";

import { LandingPage } from "@/components/landing-page";
import { RunDemoPage } from "@/components/run-demo-page";
import {
  demoRun,
  getActiveTimelineStep,
  getDemoMemoPath,
  getDemoRunPath,
  getPrimaryMemoSection,
} from "@/lib/demo-run";

describe("demo run helpers", () => {
  it("returns stable route paths for the demo flow", () => {
    expect(getDemoRunPath(demoRun)).toBe("/run/demo");
    expect(getDemoMemoPath(demoRun)).toBe("/memo/demo");
  });

  it("returns the active timeline step and primary memo section", () => {
    expect(getActiveTimelineStep(demoRun).agent).toBe("Approval");
    expect(getPrimaryMemoSection(demoRun)?.title).toBe("Executive summary");
  });
});

describe("critical flow surfaces", () => {
  it("renders the landing page with the primary investigation action", () => {
    render(<LandingPage />);

    expect(screen.getByRole("link", { name: /start investigation/i })).toHaveAttribute(
      "href",
      "/investigation/new",
    );
    expect(screen.getByText(/strategy memo workflow/i)).toBeInTheDocument();
  });

  it("renders the run page with approval and final memo actions", () => {
    render(<RunDemoPage />);

    expect(screen.getByRole("link", { name: /continue memo/i })).toHaveAttribute(
      "href",
      "/memo/demo",
    );
    expect(screen.getByRole("link", { name: /approve direction/i })).toHaveAttribute(
      "href",
      "/memo/demo",
    );
    expect(screen.getAllByText(/awaiting human direction/i)).toHaveLength(2);
  });
});
