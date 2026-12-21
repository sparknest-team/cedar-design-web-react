import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Docs from "../App";
import { Message } from "../../src/message";
import { practicePages } from "../doc-routes";
import { standaloneSource } from "../standalone-source";

const rawDemos = import.meta.glob<string>("../practices/**/*.tsx", { query: "?raw", import: "default", eager: true });
const rawGuides = import.meta.glob<string>("../practices/**/guide.*.md", { query: "?raw", import: "default", eager: true });

vi.mock("@sparknest/ui-doc-preview-react", () => ({
  DemoSource: () => null,
  DocsNavigation: ({ label, children }: { label: string; children: React.ReactNode }) => <nav aria-label={label}>{children}</nav>,
  DocsSearch: () => null,
}));
vi.mock("../ComponentExamples", () => ({
  componentLinks: [],
  ComponentExamples: () => null,
  ExampleOutline: () => null,
  LocalizedExample: () => null,
  ExampleChapters: () => null,
}));

afterEach(() => {
  Message.clear();
  cleanup();
  sessionStorage.clear();
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  vi.restoreAllMocks();
});

it("renders the 11-scenario overview, filters categories, and navigates across all 11 practice routes", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/");
  render(<Docs />);

  expect(screen.getByRole("heading", { name: "Business Scenarios & Best Practices" })).toBeTruthy();
  expect(practicePages).toHaveLength(11);

  fireEvent.click(screen.getByRole("button", { name: "Core Base (6)" }));
  expect(screen.getByRole("link", { name: "Operations Dashboard" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Alarms & Incident Ops" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Domain Workflows (5)" }));
  expect(screen.getByRole("link", { name: "Alarms & Incident Ops" })).toBeTruthy();
  expect(screen.queryByRole("link", { name: "Operations Dashboard" })).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "All Scenarios (11)" }));

  for (const item of practicePages) {
    window.history.replaceState(null, "", `/preview/en-US/${item.route}/`);
    cleanup();
    render(<Docs />);
    expect(document.querySelector(".example-card")).toBeTruthy();
  }
});

it("saves and restores a step-form draft, preserves input on simulated failure, and submits cleanly", async () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/form/");
  render(<Docs />);

  const titleInput = screen.getByRole("textbox", { name: "Project Title" }) as HTMLInputElement;
  fireEvent.change(titleInput, { target: { value: "East Hub Phase-3 Supercharger" } });
  fireEvent.click(screen.getByRole("button", { name: "Save Draft" }));

  fireEvent.change(titleInput, { target: { value: "" } });
  expect(titleInput.value).toBe("");

  fireEvent.click(screen.getByRole("button", { name: "Restore Draft" }));
  expect((screen.getByRole("textbox", { name: "Project Title" }) as HTMLInputElement).value).toBe(
    "East Hub Phase-3 Supercharger",
  );

  fireEvent.click(screen.getByRole("button", { name: "Next Step" }));
  await screen.findByRole("textbox", { name: "Technical Rollout Plan" });

  fireEvent.click(screen.getByRole("button", { name: "Next Step" }));
  expect(screen.getByText("East Hub Phase-3 Supercharger")).toBeTruthy();

  fireEvent.click(screen.getByRole("switch", { name: "Simulate gateway timeout" }));
  fireEvent.click(screen.getByRole("button", { name: "Submit Proposal" }));
  expect(screen.getByText(/Approval gateway timed out/)).toBeTruthy();
  expect(screen.getByText("East Hub Phase-3 Supercharger")).toBeTruthy();

  fireEvent.click(screen.getByRole("switch", { name: "Simulate gateway timeout" }));
  fireEvent.click(screen.getByRole("button", { name: "Submit Proposal" }));

  await waitFor(() => expect(screen.getByText("Expansion Proposal Submitted")).toBeTruthy());
  expect(screen.getByRole("link", { name: "View Receipt Page" }).getAttribute("href")).toContain(
    "/preview/en-US/practices/result/?project=APPLY-2026-309",
  );
});

it("advances 1-based lifecycle steps to final completion and logs safety checklist audits on detail page", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/zh-CN/practices/detail/");
  render(<Docs />);

  const advanceBtn = screen.getByRole("button", { name: "推进下一阶段" });
  fireEvent.click(advanceBtn);
  fireEvent.click(advanceBtn);

  expect(screen.getByText("已签收")).toBeTruthy();
  const stepsRoot = document.querySelector(".c-steps");
  expect(stepsRoot?.querySelectorAll(".c-steps-item-finish")).toHaveLength(4);
});

it("compiles standalone sources for all 11 scenarios in both locales without Chinese leak in en-US", async () => {
  for (const practice of practicePages) {
    const zhRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.zh-CN.tsx`];
    const enRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.en-US.tsx`];
    const zhGuide = rawGuides[`../practices/${practice.id}/guide.zh-CN.md`];
    const enGuide = rawGuides[`../practices/${practice.id}/guide.en-US.md`];

    expect(zhGuide?.startsWith("# ")).toBe(true);
    expect(enGuide?.startsWith("# ")).toBe(true);

    const zhCompiled = await standaloneSource(zhRaw, `${practice.demo}.zh-CN.tsx`);
    const enCompiled = await standaloneSource(enRaw, `${practice.demo}.en-US.tsx`);

    expect(zhCompiled).toContain("@cedar-design/ui-react");
    expect(enCompiled).toContain("@cedar-design/ui-react");
    expect(/[\u4e00-\u9fff]/.test(enCompiled)).toBe(false);
    expect(/[\u4e00-\u9fff]/.test(enGuide)).toBe(false);
  }
});
