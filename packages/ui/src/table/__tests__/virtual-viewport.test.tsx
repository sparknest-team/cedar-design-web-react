import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VirtualViewport } from "../features/virtual/VirtualViewport";
import { createVirtualRowPlan } from "../features/virtual/row-plan";
const rows = Array.from({ length: 100 }, (_, key) => ({ key, raw: {} }));
const plan = createVirtualRowPlan({
  virtual: {},
  records: rows,
  headerRows: 1,
  expandedRowKeys: [],
  showEmptyTree: false,
  renderExpandContent: () => null,
});
const props = {
  prefix: "c-table",
  rows,
  plan,
  height: 40,
  buffer: 0,
  estimatedSize: 20,
  colSpan: 1,
  renderHeader: () => null,
  renderRow: ({ key }: { key: string | number }, i: number) => (
    <tr aria-rowindex={i + 2}>
      <td>{String(key)}</td>
    </tr>
  ),
};
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it("updates native table rows and spacer heights at exact scroll boundaries", () => {
  const view = render(<VirtualViewport {...props} fixedSize />);
  const viewport = view.container.querySelector<HTMLDivElement>(".c-table-body")!;
  expect(screen.getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
    "0",
    "1",
  ]);
  fireEvent.scroll(viewport, { target: { scrollTop: 400 } });
  expect(screen.getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
    "20",
    "21",
  ]);
  expect(screen.getByRole("table").getAttribute("aria-rowcount")).toBe("101");
  expect(
    [...viewport.querySelectorAll<HTMLElement>("tbody[aria-hidden] td")].map(
      (cell) => cell.style.height,
    ),
  ).toEqual(["400px", "1560px"]);
});
it("retains a measured tall group in offscreen padding", () => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
    function (this: HTMLElement) {
      return new DOMRect(
        0,
        0,
        100,
        this.dataset.virtualIndex === "0" ? 60 : 20,
      );
    },
  );
  const view = render(<VirtualViewport {...props} />);
  fireEvent.scroll(view.container.querySelector(".c-table-body")!, {
    target: { scrollTop: 60 },
  });
  expect(screen.getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
    "1",
    "2",
  ]);
  expect(
    view.container.querySelector<HTMLElement>("tbody[aria-hidden] td")?.style
      .height,
  ).toBe("60px");
});
