import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { TablePagination } from "../desktop/TablePagination";
import { useTablePage } from "../features/pagination/state";
import type { TablePaginationConfig } from "../types";
afterEach(cleanup);
function Area({ config }: { config: TablePaginationConfig }) {
  const page = useTablePage(config);
  return (
    <>
      <TablePagination
        pagination={config}
        page={page.page}
        pageSize={page.pageSize}
        onPageChange={page.handlePageChange}
        onPageSizeChange={page.handlePageSizeChange}
        filteredTotal={3}
        hasRows
        stickyPagination={12}
        dir="rtl"
      />
      <div id="pager-host" />
    </>
  );
}
it("finds a sibling committed later, keeps its pager mounted and honors a remote total", () => {
  const config = {
    container: "#pager-host",
    total: 70,
    defaultPageSize: 10,
    align: "start" as const,
  };
  const view = render(<Area config={config} />);
  const nav = screen.getByRole("navigation");
  expect(nav.closest("#pager-host")).toBeTruthy();
  expect(nav.closest<HTMLElement>(".c-table-footer-sticky")?.style.bottom).toBe(
    "12px",
  );
  fireEvent.click(screen.getByRole("button", { name: "下一页" }));
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe("2");
  view.rerender(<Area config={{ ...config, total: 80 }} />);
  expect(screen.getByRole("navigation")).toBe(nav);
});
it("renders inline during SSR and supplies the custom pager with the effective total and callbacks", () => {
  const change = vi.fn(),
    size = vi.fn();
  const element = (
    <TablePagination
      page={2}
      pageSize={10}
      hasRows
      filteredTotal={22}
      stickyPagination={false}
      onPageChange={change}
      onPageSizeChange={size}
      renderPagination={(scope) => (
        <button
          onClick={() => {
            scope.onChange(3);
            scope.onPageSizeChange(20);
          }}
        >
          {scope.page}/{scope.total}
        </button>
      )}
    />
  );
  expect(renderToString(element)).toMatch(
    /<button[^>]*>2(?:<!-- -->)?\/(?:<!-- -->)?22<\/button>/,
  );
  render(element);
  fireEvent.click(screen.getByRole("button", { name: "2/22" }));
  expect(change).toHaveBeenCalledWith(3);
  expect(size).toHaveBeenCalledWith(20);
});

it("moves a live pager between local, detached and selector hosts and keeps its draft on a failed lookup", async () => {
  const detached = document.createElement("div");
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const ui = (container?: TablePaginationConfig["container"]) => <>
    <TablePagination page={1} pageSize={2} hasRows filteredTotal={8}
      onPageChange={() => {}} onPageSizeChange={() => {}} pagination={{container}}
      left={<input aria-label="Draft"/>} stickyPagination={0}/>
    <div id="second-pager"/>
  </>;
  try {
    const view = render(ui());
    const draft = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(draft, {target: {value: "still editing"}});
    for (const target of [detached, "#second-pager", "#missing-pager", undefined]) {
      view.rerender(ui(target));
      await Promise.resolve();
      const parent = target === detached ? detached :
        typeof target === "string" ? view.container.querySelector("#second-pager") : view.container;
      expect(parent?.querySelector("input")).toBe(draft);
      expect(draft.value).toBe("still editing");
    }
    expect(warn).toHaveBeenCalledWith("[Table] Pagination target not found: #missing-pager");
    expect(detached.childElementCount).toBe(0);
  } finally { warn.mockRestore(); }
});
