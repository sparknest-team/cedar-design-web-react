import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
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

it("renders the 11-scenario overview, filters categories, and navigates across all 11 practice routes in both locales", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/");
  render(<Docs />);

  const main = within(screen.getByRole("main"));
  expect(main.getByRole("heading", { name: "Business Scenarios & Best Practices" })).toBeTruthy();
  expect(practicePages).toHaveLength(11);

  fireEvent.click(main.getByRole("button", { name: "Core Base (6)" }));
  expect(main.getByRole("link", { name: "Operations dashboard" })).toBeTruthy();
  expect(main.queryByRole("link", { name: "Alarms and tickets" })).toBeNull();

  fireEvent.click(main.getByRole("button", { name: "Domain Workflows (5)" }));
  expect(main.getByRole("link", { name: "Alarms and tickets" })).toBeTruthy();
  expect(main.queryByRole("link", { name: "Operations dashboard" })).toBeNull();

  fireEvent.click(main.getByRole("button", { name: "All Scenarios (11)" }));
  expect(main.getByRole("link", { name: "Operations dashboard" })).toBeTruthy();
  expect(main.getByRole("link", { name: "Alarms and tickets" })).toBeTruthy();

  for (const locale of ["en-US", "zh-CN"] as const) {
    for (const item of practicePages) {
      window.history.replaceState(null, "", `/preview/${locale}/${item.route}/`);
      cleanup();
      render(<Docs />);
      expect(document.querySelector(".example-card")).toBeTruthy();
    }
  }
});

it("saves and restores a step-form draft, preserves input on simulated failure, and submits cleanly", async () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/en-US/practices/form/");
  render(<Docs />);

  expect(screen.queryByRole("button", { name: "Restore Draft" })).toBeNull();

  const nameInput = screen.getByRole("textbox", { name: "Project Name" }) as HTMLInputElement;
  fireEvent.change(nameInput, { target: { value: "East Swap Hub Winter Inspection Program" } });
  fireEvent.click(screen.getByRole("button", { name: "Save Draft" }));

  fireEvent.change(nameInput, { target: { value: "" } });
  expect(nameInput.value).toBe("");

  fireEvent.click(screen.getByRole("button", { name: "Restore Draft" }));
  expect((screen.getByRole("textbox", { name: "Project Name" }) as HTMLInputElement).value).toBe(
    "East Swap Hub Winter Inspection Program",
  );

  fireEvent.click(screen.getByRole("button", { name: "Next: Schedule & Budget" }));
  await screen.findByText("Step 2: Schedule & Budget");

  fireEvent.click(screen.getByRole("button", { name: "Next: Review & Submit" }));
  expect(screen.getByText("East Swap Hub Winter Inspection Program")).toBeTruthy();
  expect(screen.getByText("36,000 USD")).toBeTruthy();

  fireEvent.click(screen.getByRole("checkbox", { name: "Simulate upstream timeout (verify in-place retry)" }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm & Submit" }));
  expect(screen.getByText(/Gateway timeout: simulated failure/)).toBeTruthy();
  expect(screen.getByText("East Swap Hub Winter Inspection Program")).toBeTruthy();

  fireEvent.click(screen.getByRole("checkbox", { name: "Simulate upstream timeout (verify in-place retry)" }));
  fireEvent.click(screen.getByRole("button", { name: "Confirm & Submit" }));

  await waitFor(() => expect(screen.getByText("Project Request Submitted")).toBeTruthy());
  expect(screen.getByRole("link", { name: "View Detail Page" }).getAttribute("href")).toContain(
    "/preview/en-US/practices/detail/?project=P-1008",
  );
  expect(screen.getByRole("link", { name: "View Receipt Page" }).getAttribute("href")).toContain(
    "/preview/en-US/practices/result/?project=P-1008",
  );
});

it("gates lifecycle step progression on outbound safety checks and logs audit notes on detail page", () => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  window.history.replaceState(null, "", "/preview/zh-CN/practices/detail/");
  render(<Docs />);

  const advanceBtn = screen.getByRole("button", { name: "推进下一阶段" });
  const stepsRoot = document.querySelector(".c-steps");

  // Blocked while c3 check is unchecked
  fireEvent.click(advanceBtn);
  expect(stepsRoot?.querySelectorAll(".c-steps-item-finish")).toHaveLength(1);

  // Complete the remaining outbound safety check
  fireEvent.click(screen.getByRole("checkbox", { name: "防震锁扣与运输铅封拍照归档" }));

  fireEvent.click(advanceBtn);
  expect(stepsRoot?.querySelectorAll(".c-steps-item-finish")).toHaveLength(2);

  fireEvent.click(advanceBtn);
  expect(screen.getByText("已签收")).toBeTruthy();
  expect(stepsRoot?.querySelectorAll(".c-steps-item-finish")).toHaveLength(4);

  // Switch to audit & transfer logs tab and append a follow-up note
  fireEvent.click(screen.getByRole("tab", { name: "审计与流转记录" }));
  expect(screen.getByText("完成核验项：防震锁扣与运输铅封拍照归档")).toBeTruthy();

  const noteInput = screen.getByRole("textbox", { name: "现场跟进备注" });
  fireEvent.change(noteInput, { target: { value: "铅封完好已入站上架" } });
  fireEvent.click(screen.getByRole("button", { name: "记录备注" }));
  expect(screen.getByText("跟进备注：铅封完好已入站上架")).toBeTruthy();
});

it("compiles standalone sources for all 11 scenarios in both locales without Chinese leak in en-US", async () => {
  for (const practice of practicePages) {
    const zhRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.zh-CN.tsx`];
    const enRaw = rawDemos[`../practices/${practice.id}/${practice.demo}.en-US.tsx`];
    const zhGuide = rawGuides[`../practices/${practice.id}/guide.zh-CN.md`];
    const enGuide = rawGuides[`../practices/${practice.id}/guide.en-US.md`];

    expect(zhGuide?.startsWith("# ")).toBe(true);
    expect(enGuide?.startsWith("# ")).toBe(true);
    expect(/[\u4e00-\u9fff]/.test(enRaw)).toBe(false);
    expect(/[\u4e00-\u9fff]/.test(enGuide)).toBe(false);

    const zhCompiled = await standaloneSource(zhRaw, `${practice.demo}.zh-CN.tsx`);
    const enCompiled = await standaloneSource(enRaw, `${practice.demo}.en-US.tsx`);

    expect(zhCompiled).toContain("@cedar-design/ui-react");
    expect(enCompiled).toContain("@cedar-design/ui-react");
    expect(/[\u4e00-\u9fff]/.test(enCompiled)).toBe(false);
  }
});
