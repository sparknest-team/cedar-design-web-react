import { TableDirection } from "../structure";
import { Activity, createRef, useState } from "react";
import type { TableInstance } from "../index";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Table } from "../Table";
import type { TableColumnData, TableRowKey } from "../types";
afterEach(cleanup);

it("restores the public expander after suspending a pending child load", () => {
  const jobs: ((children: {key:string;name:string;isLeaf:boolean}[]) => void)[] = [];
  const data = [{key:"branch",name:"Branch"}];
  const loadMore = (_record: unknown, done: typeof jobs[number]) => {jobs.push(done);};
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Table data={data} columns={[{dataIndex:"name"}]} pagination={false} loadMore={loadMore}/>
  </Activity>;
  const view = render(tree("visible"));
  const expander = () => within(view.getByText("Branch").closest("tr")!).getByRole("button");
  fireEvent.click(expander());
  expect(jobs).toHaveLength(1);
  view.rerender(tree("hidden"));
  act(() => jobs[0]([{key:"stale",name:"Obsolete child",isLeaf:true}]));
  view.rerender(tree("visible"));
  expect(view.queryByText("Obsolete child")).toBeNull();
  fireEvent.click(expander());
  expect(jobs).toHaveLength(2);
  act(() => jobs[1]([{key:"fresh",name:"Fresh child",isLeaf:true}]));
  fireEvent.click(expander());
  expect(view.getByText("Fresh child")).toBeTruthy();
});

it("reports a rejected child loader and allows retry from the table expander", async () => {
  const cause = new Error("Unable to load children");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    type Done = (children: { key: string; name: string; isLeaf: boolean }[]) => void;
    const loadMore = vi.fn()
      .mockImplementationOnce(() => Promise.reject(cause))
      .mockImplementation((_: unknown, done: Done) => done([{key:"child", name:"Loaded child", isLeaf:true}]));
    const view = render(<Table data={[{key:"branch", name:"Branch"}]} columns={[{dataIndex:"name"}]}
      pagination={false} loadMore={loadMore} />);
    const expander = () => within(view.getByText("Branch").closest("tr")!).getByRole("button");
    await act(async () => { fireEvent.click(expander()); });
    expect(reportError).toHaveBeenCalledExactlyOnceWith(cause);
    expect(expander().getAttribute("aria-busy")).toBeNull();
    fireEvent.click(expander());
    expect(loadMore).toHaveBeenCalledTimes(2);
    expect(view.queryByText("Loaded child")).toBeNull();
    fireEvent.click(expander());
    expect(view.getByText("Loaded child")).toBeTruthy();
    expect(loadMore).toHaveBeenCalledTimes(2);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each([false, true])("selects all eligible rows on the accepted page in the same batch (controlled=%s)", controlled => {
  const ref = createRef<TableInstance>();
  const changed = vi.fn();
  const view = render(<Table ref={ref} columns={[{dataIndex:"name",title:"Name"}]}
    data={[{key:"a",name:"First"},{key:"b",name:"Second"},{key:"c",name:"Third",disabled:true},
      {key:"d",name:"Fourth"}]}
    pagination={controlled ? {modelValue:1,pageSize:1} : {defaultPageSize:1}}
    rowSelection={{}} defaultSelectedKeys={["retained"]} onSelectedKeysChange={changed}
    renderPagination={({onChange,onPageSizeChange}) => <button onClick={() => {
      onChange(2);
      onPageSizeChange(2);
      ref.current!.selectAll();
    }}>Select page</button>} />);
  fireEvent.click(view.getByRole("button", {name:"Select page"}));
  expect(changed.mock.calls).toEqual([[["retained", controlled ? "a" : "d"]]]);
  expect(view.queryByText(controlled ? "First" : "Fourth")).toBeTruthy();
});

it.each([
  ["filter", false, "b"],
  ["sort", false, "a"],
  ["both", false, "b"],
  ["both", true, "a"],
] as const)("selects from the effective rows after clearing %s (controlled=%s)", (criteria, controlled, expected) => {
  const api = createRef<TableInstance>();
  const selected = vi.fn();
  const columns: TableColumnData[] = [
    {
      dataIndex: "score",
      title: "Score",
      sortable: {
        sortDirections: ["ascend", "descend"],
        ...(controlled ? { sortOrder: "ascend" } : { defaultSortOrder: "ascend" }),
      },
    },
    {
      dataIndex: "bucket",
      title: "Bucket",
      filterable: {
        filters: [{ text: "Keep", value: "keep" }],
        filter: (values, row) => values.includes(String(row.bucket)),
        ...(controlled ? { filteredValue: ["keep"] } : { defaultFilteredValue: ["keep"] }),
      },
    },
  ];
  const view = render(
    <Table
      ref={api}
      columns={columns}
      data={[
        { key: "a", score: 30, bucket: "keep" },
        { key: "b", score: 10, bucket: "skip" },
        { key: "c", score: 20, bucket: "keep" },
      ]}
      pagination={{ defaultPageSize: 1 }}
      rowSelection={{}}
      defaultSelectedKeys={["retained"]}
      onSelectedKeysChange={selected}
      renderPagination={({ onChange }) => (
        <button onClick={() => {
          const table = api.current!;
          if (criteria !== "sort") table.clearFilters();
          if (criteria !== "filter") table.clearSorters();
          if (criteria === "both") onChange(2);
          table.selectAll();
        }}>Clear and select</button>
      )}
    />,
  );
  fireEvent.click(view.getByRole("button", { name: "Clear and select" }));
  expect(selected.mock.calls).toEqual([[["retained", expected]]]);
});

it.each(["onSelect", "onSelectionChange"] as const)(
  "keeps a replacement selection made inside %s", callback => {
    const ref = createRef<TableInstance>();
    const changed = vi.fn(), updated = vi.fn(), selected = vi.fn();

    function Fixture() {
      const [keys, setKeys] = useState<TableRowKey[]>(["a"]);
      return <Table ref={ref} selectedKeys={keys} rowSelection={{}} pagination={false}
        columns={[{ dataIndex: "name" }]}
        data={[{ key: "a", name: "First" }, { key: "b", name: "Second" }]}
        onSelect={next => {
          selected(next);
          if (callback === "onSelect") ref.current!.select(["a", "b"], false);
        }}
        onSelectionChange={next => {
          changed(next);
          if (callback === "onSelectionChange" && next.length) ref.current!.select(["a", "b"], false);
        }}
        onSelectedKeysChange={next => {
          updated(next);
          setKeys(next);
        }} />;
    }

    const view = render(<Fixture />);
    const checkbox = (name: string) =>
      within(view.getByText(name).closest("tr")!).getByRole("checkbox") as HTMLInputElement;
    fireEvent.click(checkbox("Second"));

    expect(selected).toHaveBeenCalledExactlyOnceWith(["a", "b"]);
    expect(changed.mock.calls).toEqual(callback === "onSelect" ? [[[]]] : [[["a", "b"]], [[]]]);
    expect(updated).toHaveBeenCalledExactlyOnceWith([]);
    expect(checkbox("First").checked).toBe(false);
    expect(checkbox("Second").checked).toBe(false);
  },
);

it("keeps the latest filter when a clear callback immediately restores it", () => {
  const ref = createRef<TableInstance>();
  const observed = vi.fn(), results = vi.fn();
  const view = render(<Table ref={ref} pagination={false}
    data={[
      { key: "west", zone: "west", state: "active" },
      { key: "east", zone: "east", state: "active" },
      { key: "archived", zone: "west", state: "archived" },
    ]}
    columns={[
      { dataIndex: "zone", filterable: { defaultFilteredValue: ["west"], filter: (values, row) => values.includes(row.zone) } },
      { dataIndex: "state", filterable: { defaultFilteredValue: ["active"], filter: (values, row) => values.includes(row.state) } },
    ]}
    onFilterChange={(field, values) => {
      observed(field, values);
      if (field === "zone" && values.length === 0) ref.current!.resetFilters("zone");
    }}
    onChange={(rows, extra) => results(rows.map(row => row.key), extra.filters)} />);

  act(() => ref.current!.clearFilters());

  expect(observed.mock.calls).toEqual([["zone", []], ["zone", ["west"]]]);
  expect(results.mock.calls).toEqual([[["west"], { zone: ["west"], state: ["active"] }]]);
  expect(view.getAllByRole("row").slice(1).map(row => row.textContent)).toEqual(["westactive"]);
});

it("keeps the latest order when a reset callback immediately clears sorting", () => {
  const ref = createRef<TableInstance>();
  const observed = vi.fn(), results = vi.fn();
  const view = render(<Table ref={ref} pagination={false}
    data={[{ key: "a", score: 10 }, { key: "b", score: 20 }]}
    columns={[{ dataIndex: "score", sortable: { defaultSortOrder: "descend", sortDirections: ["descend", "ascend"] } }]}
    onSorterChange={(field, direction) => {
      observed(field, direction);
      if (direction === "descend") ref.current!.clearSorters();
    }}
    onChange={(rows, extra) => results(rows.map(row => row.key), extra.sorter)} />);

  act(() => ref.current!.resetSorters());

  expect(observed.mock.calls).toEqual([["score", "descend"], ["score", ""]]);
  expect(results.mock.calls).toEqual([[["a", "b"], undefined]]);
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(["10", "20"]);
});

it.each(["onExpand", "onExpandedChange"] as const)(
  "keeps the replacement expansion requested inside %s", callback => {
    const ref = createRef<TableInstance>();
    const changed = vi.fn(), updated = vi.fn();
    let replace = true;

    function Fixture() {
      const [keys, setKeys] = useState<TableRowKey[]>([]);
      return <Table ref={ref} expandedKeys={keys} pagination={false}
        columns={[{ dataIndex: "name" }]} data={[{ key: "a", name: "First" }]}
        expandable={{ expandedRowRender: () => "Row details" }}
        onExpand={() => {
          if (replace && callback === "onExpand") ref.current!.expandAll(false);
        }}
        onExpandedChange={next => {
          changed(next);
          if (replace && callback === "onExpandedChange" && next.length) ref.current!.expandAll(false);
        }}
        onExpandedKeysChange={next => {
          updated(next);
          setKeys(next);
        }} />;
    }

    const view = render(<Fixture />);
    const toggle = within(view.getByText("First").closest("tr")!).getByRole("button");
    fireEvent.click(toggle);

    expect(changed.mock.calls).toEqual(callback === "onExpand" ? [[[]]] : [[["a"]], [[]]]);
    expect(updated).toHaveBeenCalledExactlyOnceWith([]);
    expect(view.queryByText("Row details")).toBeNull();

    replace = false;
    fireEvent.click(toggle);
    expect(updated).toHaveBeenLastCalledWith(["a"]);
    expect(view.getByText("Row details")).toBeTruthy();
  },
);

it("runs retained instance commands against the current rows, columns and callbacks", () => {
  const ref = createRef<TableInstance>();
  const oldSelection = vi.fn(), selection = vi.fn(), expanded = vi.fn(), filtered = vi.fn(), sorted = vi.fn();
  const table = (latest: boolean) => {
    const field = latest ? "next" : "old";
    return <Table ref={ref}
      columns={[{dataIndex:field, title:field,
        filterable:{filters:[], filter:() => true}, sortable:{sortDirections:["ascend"]}}]}
      data={latest ? [{key:"x"}, {key:"y"}] : [{key:"a"}, {key:"b"}]}
      pagination={{modelValue: latest ? 2 : 1, pageSize:1}}
      rowSelection={{type:"checkbox"}} selectedKeys={[latest ? "keep" : "old"]}
      expandedKeys={[latest ? "persist" : "old"]}
      onSelectionChange={latest ? selection : oldSelection}
      onExpandedChange={latest ? expanded : undefined}
      onFilterChange={latest ? filtered : undefined}
      onSorterChange={latest ? sorted : undefined}/>;
  };
  const view = render(table(false));
  const {select, selectAll, expand, expandAll, clearFilters, resetSorters} = ref.current!;
  view.rerender(table(true));
  act(() => {
    select("x");
    selectAll();
    expand("y");
    expandAll();
    clearFilters();
    resetSorters();
  });
  expect(oldSelection).not.toHaveBeenCalled();
  expect(selection.mock.calls.map(([keys]) => keys)).toEqual([["keep","x"], ["keep","y"]]);
  expect(expanded.mock.calls.map(([keys]) => keys)).toEqual([["persist","y"], ["x","y"]]);
  expect(filtered.mock.calls[0]?.slice(0, 2)).toEqual(["next", []]);
  expect(sorted.mock.calls[0]?.slice(0, 2)).toEqual(["next", ""]);

  view.unmount();
  act(() => { select("x"); expandAll(); clearFilters(); resetSorters(); });
  expect(selection).toHaveBeenCalledTimes(2);
  expect(expanded).toHaveBeenCalledTimes(2);
  expect(filtered).toHaveBeenCalledOnce();
  expect(sorted).toHaveBeenCalledOnce();
});

it.each([["filter", false], ["sorter", false], ["filter", true]] as const)(
  "reports combined state when %s clears first (controlled: %s)",
  (first, controlled) => {
    const api = createRef<TableInstance>(), change = vi.fn();
    const rows = [
      {key:"a", score:30, bucket:"keep"},
      {key:"b", score:10, bucket:"skip"},
      {key:"c", score:20, bucket:"keep"},
    ];
    const columns: TableColumnData[] = [
      {dataIndex:"score", title:"Score", sortable:{
        sortDirections:["ascend", "descend"],
        ...(controlled ? {sortOrder:"ascend"} : {defaultSortOrder:"ascend"}),
      }},
      {dataIndex:"bucket", title:"Bucket", filterable:{
        filters:[{text:"Keep",value:"keep"}],
        filter:(values,row) => values.includes(String(row.bucket)),
        ...(controlled ? {filteredValue:["keep"]} : {defaultFilteredValue:["keep"]}),
      }},
    ];
    const view = render(<Table ref={api} columns={columns} data={rows} onChange={change}
      pagination={{defaultPageSize:1}}
      renderPagination={scope => <button onClick={() => {
        const table = api.current!;
        if (first === "filter") {
          table.clearFilters();
          table.clearSorters();
        } else {
          table.clearSorters();
          table.clearFilters();
        }
        scope.onChange(2);
      }}>Reset and page</button>}/>);
    fireEvent.click(view.getByRole("button", {name:"Reset and page"}));
    expect(change.mock.calls.map(([records, context, sorted]) => ({
      type:context.type,
      page:context.page,
      filters:context.filters.bucket,
      sort:context.sorter?.direction,
      visible:records.map((row: {key:string}) => row.key),
      all:sorted.map((row: {raw:{key:string}}) => row.raw.key),
    }))).toEqual(controlled ? [
      {type:"filter", page:1, filters:["keep"], sort:"ascend", visible:["c"], all:["c","a"]},
      {type:"sorter", page:1, filters:["keep"], sort:"ascend", visible:["c"], all:["c","a"]},
      {type:"pagination", page:2, filters:["keep"], sort:"ascend", visible:["a"], all:["c","a"]},
    ] : [
      first === "filter"
        ? {type:"filter", page:1, filters:[], sort:"ascend", visible:["b"], all:["b","c","a"]}
        : {type:"sorter", page:1, filters:["keep"], sort:undefined, visible:["a"], all:["a","c"]},
      {type:first === "filter" ? "sorter" : "filter", page:1, filters:[], sort:undefined, visible:["a"], all:["a","b","c"]},
      {type:"pagination", page:2, filters:[], sort:undefined, visible:["b"], all:["a","b","c"]},
    ]);
  },
);

it.each([false, true])("reports effective pagination during consecutive requests (controlled: %s)", controlled => {
  const change = vi.fn();
  const page = vi.fn(), size = vi.fn();
  const rows = Array.from({ length: 8 }, (_, index) => ({ key: String(index), label: "Row " + index }));
  const view = render(<Table data={rows} columns={[{ dataIndex: "label", title: "Label" }]}
    pagination={controlled ? {modelValue: 1, pageSize: 2} : {defaultPageSize: 2}}
    onChange={change} onPageChange={page} onPageSizeChange={size}
    renderPagination={scope => <button onClick={() => {
      scope.onChange(2);
      scope.onPageSizeChange(3);
    }}>Change page and size</button>}/>);
  fireEvent.click(view.getByRole("button", {name: "Change page and size"}));
  expect(page).toHaveBeenCalledExactlyOnceWith(2);
  expect(size).toHaveBeenCalledExactlyOnceWith(3);
  expect(change.mock.calls.map(([records, context]) => ({
    page: context.page, size: context.pageSize, type: context.type,
    keys: records.map((record: {key: string}) => record.key),
  }))).toEqual(controlled ? [
    {page: 1, size: 2, type: "pagination", keys: ["0", "1"]},
    {page: 1, size: 2, type: "pagination", keys: ["0", "1"]},
  ] : [
    {page: 2, size: 2, type: "pagination", keys: ["2", "3"]},
    {page: 2, size: 3, type: "pagination", keys: ["3", "4", "5"]},
  ]);
});

const columns: TableColumnData[] = [
  {
    dataIndex: "score",
    title: "Score",
    sortable: { sortDirections: ["ascend", "descend"] },
  },
];
const data = [
  { key: "a", score: 30 },
  { key: "b", score: 10 },
  { key: "c", score: 20 },
];
it("sorts before paging, preserves selected records across pages and associates data cells with their header", () => {
  const changed = vi.fn();
  render(
    <Table
      data={data}
      columns={columns}
      pagination={{ defaultPageSize: 1 }}
      rowSelection={{}}
      onPageChange={changed}
    />,
  );
  const cell = () =>
    screen
      .getByRole("table")
      .querySelector<HTMLTableCellElement>('td[data-column-key="score"]')!;
  expect(cell().textContent).toBe("30");
  fireEvent.click(screen.getByRole("button", { name: "Score" }));
  expect(cell().textContent).toBe("10");
  expect(document.getElementById(cell().headers)?.textContent).toContain(
    "Score",
  );
  fireEvent.click(within(cell().parentElement!).getByRole("checkbox"));
  fireEvent.click(screen.getByRole("button", { name: "下一页" }));
  expect(cell().textContent).toBe("20");
  expect(changed).toHaveBeenCalledWith(2);
  fireEvent.click(screen.getByRole("button", { name: "上一页" }));
  expect(
    within(cell().parentElement!).getByRole("checkbox", { checked: true }),
  ).toBeTruthy();
});
it("switches to virtual rows with the same column values and full logical row count", () => {
  const view = render(
    <Table
      columns={columns}
      data={data}
      pagination={false}
      virtualListProps={{
        height: 20,
        estimatedSize: 20,
        fixedSize: true,
        buffer: 0,
      }}
    />,
  );
  expect(screen.getByRole("table").getAttribute("aria-rowcount")).toBe("4");
  fireEvent.scroll(view.container.querySelector(".c-table-body")!, {
    target: { scrollTop: 40 },
  });
  expect(
    screen
      .getByRole("cell", { name: "20" })
      .parentElement?.getAttribute("aria-rowindex"),
  ).toBe("4");
});

it("uses nested column declarations in JSX order and restores configured columns when removed", () => {
  const fallback: TableColumnData[] = [
    { dataIndex: "score", title: "Fallback" },
  ];
  const draw = (reverse: boolean, visible: boolean) => (
    <Table data={data} columns={fallback} pagination={false}>
      {visible && (
        <Table.Column title="Group">
          {(reverse ? ["key", "score"] : ["score", "key"]).map((field) => (
            <Table.Column
              key={field}
              dataIndex={field}
              renderTitle={() => field.toUpperCase()}
              renderCell={({ record, rowIndex }) =>
                String(record[field]) + "@" + rowIndex
              }
            />
          ))}
        </Table.Column>
      )}
    </Table>
  );
  const view = render(draw(false, true));
  const titles = () =>
    screen.getAllByRole("columnheader").map((h) => h.textContent);
  expect(titles()).toEqual(["Group", "SCORE", "KEY"]);
  expect(screen.getByRole("cell", { name: "30@0" })).toBeTruthy();
  view.rerender(draw(true, true));
  expect(titles()).toEqual(["Group", "KEY", "SCORE"]);
  view.rerender(draw(true, false));
  expect(titles()).toEqual(["Fallback"]);
  expect(screen.getByRole("cell", { name: "30" })).toBeTruthy();
});

it("renders hand-written semantic sections, spans and RTL fixed cells without running data renderers", () => {
  const summary = vi.fn(() => []);
  const row = { key: 1, raw: { label: "River" } };
  render(
    <Table dir="rtl" data={data} columns={columns} summary={summary}>
      <Table.Thead>
        <Table.Tr>
          <Table.Th id="manual" scope="col" colSpan={2}>
            Names
          </Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        <Table.Tr checked>
          <Table.Td headers="manual" column={{ fixed: "left" }}>
            West
          </Table.Td>
          <Table.Td
            headers="manual"
            column={{ dataIndex: "label", fixed: "right" }}
            record={row}
          />
        </Table.Tr>
      </Table.Tbody>
    </Table>,
  );
  expect(
    screen.getByRole("columnheader", { name: "Names" }).getAttribute("colspan"),
  ).toBe("2");
  const cells = screen.getAllByRole("cell");
  expect(cells.map((cell) => cell.textContent)).toEqual(["River", "West"]);
  expect(cells[0].getAttribute("headers")).toBe("manual");
  expect(cells[0].parentElement?.classList.contains("c-table-tr-checked")).toBe(
    true,
  );
  expect(summary).not.toHaveBeenCalled();
  expect(screen.queryByRole("navigation")).toBeNull();
});

it("applies all eight instance commands to the rendered rows, filters and sorter", () => {
  const ref = createRef<TableInstance>();
  const columns: TableColumnData[] = [
    {
      title: "Score",
      dataIndex: "score",
      sortable: {
        sortDirections: ["ascend", "descend"],
        defaultSortOrder: "ascend",
      },
      filterable: {
        filters: [],
        defaultFilteredValue: ["20"],
        filter: (values, record) => values.includes(String(record.score)),
      },
    },
  ];
  const selection = vi.fn(),
    expansion = vi.fn();
  render(
    <Table
      ref={ref}
      columns={columns}
      data={data}
      pagination={false}
      expandable={{ expandedRowRender: (r) => "Details " + r.key }}
      rowSelection={{}}
      onSelectionChange={selection}
      onExpandedChange={expansion}
    />,
  );
  const scores = () =>
    Array.from(
      document.querySelectorAll("tbody td[data-column-key=score]"),
      (cell) => cell.textContent,
    );
  expect(scores()).toEqual(["20"]);
  act(() => ref.current!.clearFilters(["score"]));
  expect(scores()).toEqual(["10", "20", "30"]);
  act(() => ref.current!.clearSorters());
  expect(scores()).toEqual(["30", "10", "20"]);
  act(() => ref.current!.resetSorters());
  expect(scores()).toEqual(["10", "20", "30"]);
  act(() => {
    ref.current!.select(["a", "c"]);
    ref.current!.select("c", false);
  });
  expect(selection).toHaveBeenLastCalledWith(["a"]);
  act(() => ref.current!.selectAll());
  expect(new Set(selection.mock.lastCall?.[0])).toEqual(
    new Set(["a", "b", "c"]),
  );
  act(() => ref.current!.expand("a"));
  expect(screen.getByText("Details a")).toBeTruthy();
  act(() => ref.current!.expandAll(false));
  expect(expansion).toHaveBeenLastCalledWith([]);
  expect(screen.queryByText("Details a")).toBeNull();
  act(() => ref.current!.resetFilters("score"));
  expect(scores()).toEqual(["20"]);
});

it("emits the reordered page, dragged raw record and full sorted rows from a handle", () => {
  const change = vi.fn();
  render(
    <Table
      data={data}
      columns={columns}
      draggable={{ type: "handle", title: "Move" }}
      dragHandleIcon="Move row"
      pagination={{ defaultPageSize: 2 }}
      onChange={change}
    />,
  );
  const handles = screen.getAllByText("Move row");
  const from = handles[0].closest("td")!,
    to = handles[1].closest("tr")!;
  expect(from.draggable).toBe(true);
  fireEvent.dragStart(from);
  fireEvent.dragEnter(to);
  expect(screen.getAllByText("Move row")[0].closest("tr")).toBe(to);
  fireEvent.drop(to);
  const [current, extra, sorted] = change.mock.lastCall!;
  expect(current).toEqual([data[1], data[0]]);
  expect(extra).toMatchObject({
    type: "drag",
    page: 1,
    pageSize: 2,
    dragTarget: data[0],
  });
  expect(sorted.map((row: { raw: unknown }) => row.raw)).toEqual([
    data[1],
    data[0],
    data[2],
  ]);
  expect(data.map((row) => row.key)).toEqual(["a", "b", "c"]);
});
it("delivers effective rows synchronously with sorter, pagination and filter changes", () => {
  const change = vi.fn(),
    ref = createRef<TableInstance>();
  const cols: TableColumnData[] = [
    {
      ...columns[0],
      filterable: {
        defaultFilteredValue: ["30", "10"],
        filter: (values, row) => values.includes(String(row.score)),
      },
    },
  ];
  render(
    <Table
      ref={ref}
      data={data}
      columns={cols}
      onChange={change}
      pagination={{ defaultPageSize: 1 }}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Score" }));
  expect(change.mock.lastCall?.[0]).toEqual([data[1]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({
    type: "sorter",
    sorter: { direction: "ascend", field: "score" },
  });
  fireEvent.click(screen.getByRole("button", { name: "下一页" }));
  expect(change.mock.lastCall?.[0]).toEqual([data[0]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({
    type: "pagination",
    page: 2,
  });
  act(() => ref.current!.clearFilters("score"));
  expect(change.mock.lastCall?.[0]).toEqual([data[2]]);
  expect(change.mock.lastCall?.[1]).toMatchObject({
    type: "filter",
    filters: { score: [] },
  });
});

it("commits a multi-select filter only on confirmation and resets without sorting the column", () => {
  const sorter = vi.fn(),
    filters = vi.fn();
  const cols: TableColumnData[] = [
    {
      ...columns[0],
      filterable: {
        multiple: true,
        filters: [
          { text: "Ten", value: "10" },
          { text: "Twenty", value: "20" },
        ],
        filter: (values, row) => values.includes(String(row.score)),
      },
    },
  ];
  render(
    <Table
      columns={cols}
      data={data}
      pagination={false}
      onFilterChange={filters}
      onSorterChange={sorter}
    />,
  );
  const toggle = screen.getByRole("button", { name: "筛选Score" });
  fireEvent.click(toggle);
  fireEvent.click(screen.getByRole("checkbox", { name: "Ten" }));
  fireEvent.click(screen.getByRole("checkbox", { name: "Twenty" }));
  expect(screen.getByRole("cell", { name: "30" })).toBeTruthy();
  expect(filters).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "确定" }));
  expect(screen.queryByRole("cell", { name: "30" })).toBeNull();
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(filters).toHaveBeenLastCalledWith("score", ["10", "20"], {
    score: ["10", "20"],
  });
  fireEvent.click(toggle);
  fireEvent.click(screen.getByRole("button", { name: "重置" }));
  expect(screen.getByRole("cell", { name: "30" })).toBeTruthy();
  expect(sorter).not.toHaveBeenCalled();
});

it("restores externally changed controlled values while the single-choice popup is open", () => {
  const change = vi.fn();
  const draw = (value: string) => (
    <Table
      pagination={false}
      columns={[
        {
          dataIndex: "score",
          title: "Score",
          filterable: {
            filters: [
              { text: "Ten", value: "10" },
              { text: "Twenty", value: "20" },
              { text: "Thirty", value: "30" },
            ],
            filteredValue: [value],
            filter: (values, row) => values.includes(String(row.score)),
          },
        },
      ]}
      data={data}
      onFilterChange={change}
    />
  );
  const view = render(draw("10"));
  fireEvent.click(screen.getByRole("button", { name: "筛选Score" }));
  fireEvent.click(screen.getByRole("radio", { name: "Twenty" }));
  view.rerender(draw("30"));
  expect(
    screen.getByRole("radio", { name: "Thirty", checked: true }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("radio", { name: "Ten" }));
  fireEvent.click(screen.getByRole("button", { name: "确定" }));
  expect(change).toHaveBeenLastCalledWith("score", ["10"], { score: ["30"] });
  expect(screen.getByRole("cell", { name: "30" })).toBeTruthy();
});

it("accepts a custom filter that edits and confirms in the same click", () => {
  const renderer = vi.fn<
    NonNullable<NonNullable<TableColumnData["filterable"]>["renderContent"]>
  >(({ setFilterValue, handleFilterConfirm }) => (
    <button
      onClick={(event) => {
        setFilterValue(["10"]);
        handleFilterConfirm(event);
      }}
    >
      Only ten
    </button>
  ));
  render(
    <Table
      pagination={false}
      data={data}
      columns={[
        {
          dataIndex: "score",
          title: "Score",
          filterable: {
            renderContent: renderer,
            filter: (v, r) => v.includes(String(r.score)),
          },
        },
      ]}
    />,
  );
  expect(renderer).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "筛选Score" }));
  fireEvent.click(screen.getByRole("button", { name: "Only ten" }));
  expect(screen.getAllByRole("cell").map((c) => c.textContent)).toEqual(["10"]);
});

it("applies border precedence, density and hover settings to both table layouts", () => {
  const draw = (
    manual: boolean,
    bordered: import("../types").TableBorder | boolean,
  ) => (
    <Table
      data={data}
      columns={columns}
      bordered={bordered}
      hoverable={false}
      stripe
      size="sm"
      className="inventory"
    >
      {manual && (
        <Table.Tbody>
          <Table.Tr>
            <Table.Td>Inventory</Table.Td>
          </Table.Tr>
        </Table.Tbody>
      )}
    </Table>
  );
  const view = render(draw(false, { headerCell: true, bodyCell: true }));
  const root = () => view.container.querySelector(".c-table")!;
  for (const name of [
    "c-table-border",
    "c-table-border-header-cell",
    "c-table-border-body-cell",
    "c-table-size-sm",
    "inventory",
    "c-table-stripe",
  ])
    expect(root().classList.contains(name)).toBe(true);
  expect(root().classList.contains("c-table-hover")).toBe(false);
  expect(
    root().querySelector(".c-table-container .c-table-content table"),
  ).toBeTruthy();
  view.rerender(
    draw(true, {
      wrapper: false,
      cell: true,
      headerCell: true,
      bodyCell: true,
    }),
  );
  expect(root().classList.contains("c-table-border-cell")).toBe(true);
  for (const name of [
    "c-table-border",
    "c-table-border-header-cell",
    "c-table-border-body-cell",
  ])
    expect(root().classList.contains(name)).toBe(false);
  view.rerender(<Table />);
  for (const name of ["c-table-border", "c-table-hover", "c-table-size-md"])
    expect(root().classList.contains(name)).toBe(true);
});
it("continues virtual stripes after an expanded detail row", () => {
  const view = render(
    <Table
      stripe
      columns={columns}
      data={[{ ...data[0], expand: "Extra" }, ...data.slice(1)]}
      pagination={false}
      defaultExpandedKeys={["a"]}
      virtualListProps={{ height: 200, estimatedSize: 30 }}
    />,
  );
  expect(
    [...view.container.querySelectorAll("tbody[data-virtual-index]")].map(
      (group) => group.hasAttribute("data-even-start"),
    ),
  ).toEqual([false, false, true]);
});

it.each([true, false])(
  "preserves rendered cells and focus when loading changes (manual=%s)",
  (manual) => {
    const draw = (loading: import("../Table").TableProps["loading"]) => (
      <Table
        data={data}
        columns={[
          {
            dataIndex: "key",
            render: ({ record }) => <button>{record.key}</button>,
          },
        ]}
        loading={loading}
        footer="Inventory footer"
      >
        {manual && (
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>
                <button>a</button>
              </Table.Td>
            </Table.Tr>
          </Table.Tbody>
        )}
      </Table>
    );
    const view = render(draw(false));
    const control = screen.getByRole("button", { name: "a" });
    control.focus();
    const root = view.container.querySelector(".c-table")!;
    view.rerender(
      draw({ loading: true, tip: "Refreshing inventory", hideIcon: true }),
    );
    expect(root.getAttribute("aria-busy")).toBe("true");
    expect(screen.getByText("Refreshing inventory")).toBeTruthy();
    expect(document.activeElement).toBe(control);
    expect(
      screen.getByText("Inventory footer").closest(".c-loading__content"),
    ).toBeTruthy();
    view.rerender(draw(true));
    expect(root.querySelector(".c-loading__content-overlay")).toBeTruthy();
    view.rerender(draw(false));
    expect(root.hasAttribute("aria-busy")).toBe(false);
    expect(root.querySelector(".c-loading__content-overlay")).toBeNull();
    expect(screen.getByRole("button", { name: "a" })).toBe(control);
  },
);

it("dispatches cell then row events with original records and respects stopped propagation", () => {
  const calls: string[] = [];
  render(
    <Table
      columns={columns}
      data={data}
      onCellClick={(record, column, event) => {
        expect(record).toBe(data[0]);
        expect(column.dataIndex).toBe("score");
        calls.push("cell");
        event.stopPropagation();
      }}
      onRowClick={() => calls.push("row")}
      onCellDoubleClick={() => calls.push("cell double")}
      onRowDoubleClick={() => calls.push("row double")}
      onCellContextMenu={() => calls.push("cell menu")}
      onRowContextMenu={() => calls.push("row menu")}
    />,
  );
  const cell = screen.getByRole("cell", { name: "30" });
  fireEvent.click(cell);
  fireEvent.doubleClick(cell);
  fireEvent.contextMenu(cell);
  expect(calls).toEqual([
    "cell",
    "cell double",
    "row double",
    "cell menu",
    "row menu",
  ]);
});
it("coalesces cell hover by event type and cancels pending callbacks on unmount", () => {
  vi.useFakeTimers();
  try {
    const enter = vi.fn(),
      leave = vi.fn();
    const view = render(
      <Table
        columns={columns}
        data={data}
        onCellMouseEnter={enter}
        onCellMouseLeave={leave}
      />,
    );
    const first = screen.getByRole("cell", { name: "30" }),
      second = screen.getByRole("cell", { name: "10" });
    fireEvent.mouseEnter(first);
    fireEvent.mouseLeave(first);
    fireEvent.mouseEnter(second);
    act(() => vi.advanceTimersByTime(30));
    expect(enter.mock.calls.map((call) => call[0])).toEqual([data[1]]);
    expect(leave.mock.calls.map((call) => call[0])).toEqual([data[0]]);
    fireEvent.mouseLeave(second);
    view.unmount();
    act(() => vi.advanceTimersByTime(30));
    expect(leave).toHaveBeenCalledTimes(1);
  } finally {
    vi.useRealTimers();
  }
});

it("keeps a colliding extra column independent of business sorting, rendering and header IDs", () => {
  const draw = (dir: "ltr" | "rtl", enabled: boolean) => (
    <Table
      data={data}
      columns={columns}
      dir={dir}
      pagination={false}
      extraColumn={enabled && { dataIndex: "score" }}
      renderExtraHeader={() => "Actions"}
      renderExtraCell={({ record }) => (
        <input aria-label={"Edit " + record.key} defaultValue={record.key} />
      )}
    />
  );
  const view = render(draw("ltr", true));
  fireEvent.click(screen.getByRole("button", { name: "Score" }));
  const cell = screen.getByRole("textbox", { name: "Edit b" }).closest("td")!;
  expect(cell.closest("tr")?.cells[0].textContent).toBe("10");
  expect(document.getElementById(cell.headers)?.textContent).toBe("Actions");
  expect(cell.classList.contains("c-table-col-fixed-right")).toBe(true);
  expect(cell.classList.contains("c-table-col-sorted")).toBe(false);
  expect(
    view.container
      .querySelector("colgroup col:last-child")
      ?.getAttribute("width"),
  ).toBe("28");
  const input = cell.querySelector("input")!;
  fireEvent.change(input, { target: { value: "edited" } });
  view.rerender(draw("rtl", true));
  expect(screen.getByRole("textbox", { name: "Edit b" })).toBe(input);
  expect(input.value).toBe("edited");
  expect(cell.closest("tr")?.cells[0]).toBe(cell);
  view.rerender(draw("ltr", false));
  expect(screen.queryByRole("textbox", { name: "Edit b" })).toBeNull();
});

it("redistributes columns on resize, keeps the extra column exact and overflows below the combined minimum", () => {
  let width = 600;
  const client = vi
    .spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("c-table-content") ? width : 0;
    });
  try {
    const cols: TableColumnData[] = [
      { dataIndex: "key", width: 100, fixed: "left" },
      { dataIndex: "score", minWidth: 100, fixed: "left" },
    ];
    const draw = (fit: boolean) => (
      <Table
        data={data}
        columns={cols}
        extraColumn
        fit={fit}
        pagination={false}
      />
    );
    const view = render(draw(true));
    const table = screen.getByRole("table");
    const widths = () =>
      [...table.querySelectorAll("col")].map((col) => Number(col.width));
    expect(widths()).toEqual([100, 472, 28]);
    expect(table.style.width).toBe("600px");
    expect(
      table.querySelector<HTMLElement>('td[data-column-key="score"]')?.style
        .left,
    ).toBe("100px");
    view.rerender(draw(false));
    expect(widths()).toEqual([286, 286, 28]);
    expect(
      table.querySelector<HTMLElement>('td[data-column-key="score"]')?.style
        .left,
    ).toBe("286px");
    width = 150;
    fireEvent(window, new Event("resize"));
    expect(widths()).toEqual([100, 100, 28]);
    expect(table.style.width).toBe("228px");
    expect(table.closest(".c-table-content-scroll-x")).toBeTruthy();
  } finally {
    client.mockRestore();
  }
});

it("uses measured auto-layout widths for frozen data and operation cells and clears them on returning to fixed layout", () => {
  const dimensions = vi
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLElement) {
      const width = this.dataset.operationKey
        ? 52
        : this.dataset.columnKey === "key"
          ? 135
          : 80;
      return new DOMRect(0, 0, width, 32);
    });
  try {
    const cols: TableColumnData[] = [
      { dataIndex: "key", width: 90, fixed: "left" },
      { dataIndex: "score", width: 80, fixed: "left" },
    ];
    const draw = (mode: "auto" | "fixed") => (
      <Table
        data={data}
        columns={cols}
        tableLayout={mode}
        rowSelection={{ width: 40 }}
        pagination={false}
      />
    );
    const view = render(draw("auto"));
    const second = () =>
      view.container.querySelector<HTMLElement>('td[data-column-key="score"]')!;
    expect(second().style.left).toBe("187px");
    view.rerender(draw("fixed"));
    expect(second().style.left).toBe("130px");
  } finally {
    dimensions.mockRestore();
  }
});

it("pins the whole grouped header at the requested outer offset and links body cells to local semantic headers", () => {
  const groups: TableColumnData[] = [{ title: "Metrics", children: columns }];
  const draw = (stickyHeader: false | number) => (
    <Table columns={groups} data={data} stickyHeader={stickyHeader} />
  );
  const view = render(draw(12));
  const panel = view.container.querySelector<HTMLElement>(
    ".c-table-header-sticky",
  )!;
  expect(panel.style.top).toBe("12px");
  const cell = screen.getByRole("cell", { name: "30" }) as HTMLTableCellElement;
  const local = cell.headers
    .split(" ")
    .map((id) => document.getElementById(id)!);
  expect(
    local.every((th) => th.closest("table") === cell.closest("table")),
  ).toBe(true);
  expect(
    local.map(
      (th) =>
        document.getElementById(th.getAttribute("aria-labelledby")!)
          ?.textContent,
    ),
  ).toEqual(["Metrics", expect.stringContaining("Score")]);
  fireEvent.click(within(panel).getByRole("button", { name: "Score" }));
  expect(local[1].getAttribute("aria-sort")).toBe("ascending");
  const scroll =
    view.container.querySelector<HTMLDivElement>(".c-table-content")!;
  fireEvent.scroll(scroll, { target: { scrollLeft: 48 } });
  expect(panel.querySelector(".c-table-header")?.scrollLeft).toBe(48);
  view.rerender(draw(false));
  expect(view.container.querySelector(".c-table-header-sticky")).toBeNull();
  expect(view.container.querySelector(".c-table-footer-sticky")).toBeNull();
  expect(screen.getAllByRole("table")).toHaveLength(1);
});

it("bounds the scroll viewport and separates its header when height is constrained", () => {
  const view = render(
    <Table columns={columns} data={data} height="50vh" tableLayout="auto" />,
  );
  const panel = () =>
    view.container.querySelector<HTMLElement>(".c-table-content")!;
  expect(panel().style.maxHeight).toBe("100%");
  expect(
    view.container.querySelector<HTMLElement>(".c-table")!.style.height,
  ).toBe("50vh");
  expect(view.container.querySelector(".c-table-header")).toBeTruthy();
  expect(view.container.querySelector(".c-table-header-sticky")).toBeNull();
  view.rerender(
    <Table
      columns={columns}
      data={data}
      height={240}
      maxHeight={0}
      tableLayout="auto"
    />,
  );
  expect(parseFloat(panel().style.maxHeight)).toBe(0);
  expect(panel().querySelector("table")!.style.tableLayout).toBe("fixed");
  view.rerender(
    <Table
      columns={columns}
      data={data}
      height={180}
      virtualListProps={{ height: 400 }}
    />,
  );
  expect(panel().style.maxHeight).toBe("");
  expect(
    panel().querySelector<HTMLElement>(".c-table-body")!.style.maxHeight,
  ).toBe("180px");
  view.rerender(<Table columns={columns} data={data} />);
  expect(panel().style.maxHeight).toBe("");
  expect(view.container.querySelector(".c-table-header")).toBeNull();
});

it("configures operation columns across entries and gives individual instances precedence", () => {
  Table.setPropsDefaults({ components: { operations({selection}) {
    return [{name: "audit", title: "Audit", render: row => "Item " + row.key}, ...(selection ? [selection] : [])];
  } } });
  try {
    const view = render(<Table columns={columns} data={data} rowSelection={{}}/>);
    expect(view.getByText("Item b")).toBeTruthy();
    expect(view.getAllByRole("columnheader")[0].textContent).toBe("Audit");
    expect(view.getAllByRole("checkbox").length).toBeGreaterThan(0);
    view.rerender(<Table columns={columns} data={data} rowSelection={{}} components={{operations: () => []}}/>);
    expect(view.queryByText("Item b")).toBeNull();
    expect(view.queryByRole("checkbox")).toBeNull();
    expect(view.getByRole("columnheader", {name: /Score/})).toBeTruthy();
  } finally {
    Table.setPropsDefaults({components: undefined});
  }
});

it("uses fixed layout for a nested ellipsis column and restores auto when it is removed", () => {
  const view = render(<Table tableLayout="auto" columns={[{title: "Inventory", children: [{dataIndex: "score", ellipsis: true}]}]} data={data}/>);
  expect(view.container.querySelector("table")?.style.tableLayout).toBe("fixed");
  view.rerender(<Table tableLayout="auto" columns={columns} data={data}/>);
  expect(view.container.querySelector("table")?.style.tableLayout).toBe("auto");
});

it.each(["ltr", "rtl"] as const)("resizes both split colgroups and releases the drag on layout changes in %s", dir => {
  const onColumnResize = vi.fn();
  const items = [{dataIndex: "score", title: "Score", width: 100}, {dataIndex: "key", title: "Key"}];
  const props = {dir, columns: items, data, columnResizable: true, onColumnResize, stickyHeader: true};
  const view = render(<Table {...props}/>);
  const handle = screen.getByRole("separator", {name: "调整 Score 列宽"});
  const th = handle.closest("th")!;
  vi.spyOn(th, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 100, 24));
  expect(screen.getAllByRole("separator")).toHaveLength(1);
  fireEvent.keyDown(handle, {key: dir === "rtl" ? "ArrowLeft" : "ArrowRight", shiftKey: true});
  expect(handle.getAttribute("aria-valuenow")).toBe("150");
  fireEvent.keyDown(handle, {key: "Home"});
  expect(onColumnResize).toHaveBeenLastCalledWith("score", 40);
  const pointer = typeof window.PointerEvent === "function";
  const start = pointer ? fireEvent.pointerDown : fireEvent.mouseDown;
  const move = pointer ? fireEvent.pointerMove : fireEvent.mouseMove;
  start(handle, {button: 0, pointerId: 2, clientX: 100});
  move(window, {pointerId: 2, clientX: dir === "rtl" ? 70 : 130});
  expect(onColumnResize).toHaveBeenLastCalledWith("score", 130);
  expect(handle.getAttribute("aria-valuenow")).toBe("130");
  expect(view.container.querySelectorAll('col[width="130"]')).toHaveLength(2);
  expect(th.classList.contains("c-table-th-resizing")).toBe(true);
  view.rerender(<Table {...props} tableLayout="auto"/>);
  expect(screen.queryByRole("separator")).toBeNull();
  expect(document.body.style.cursor).not.toBe("col-resize");
  move(window, {pointerId: 2, clientX: 190});
  expect(onColumnResize).toHaveBeenCalledTimes(3);
  view.rerender(<Table {...props}/>);
  expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe("130");
});

it.each([false, true])("keeps the scrolling element when switching track and native modes (virtual=%s)", virtual => {
  const onScroll = vi.fn();
  const options = { maxHeight: 140, stickyHeader: true, columns, data, pagination: false,
    virtualListProps: virtual ? {estimatedSize: 30, threshold: 0} : undefined };
  const view = render(<Table {...options} scrollbar={{type: "track", outerClass: "inventory-scroll", onScroll}}/>);
  const viewport = view.container.querySelector<HTMLDivElement>(virtual ? ".c-table-body" : ".c-table-content")!;
  expect(viewport.parentElement?.classList.contains("inventory-scroll")).toBe(true);
  expect(viewport.parentElement?.classList.contains("c-scrollbar-type-track")).toBe(true);
  expect(viewport.classList.contains("c-scrollbar-container")).toBe(true);
  viewport.scrollLeft = 81;
  const scroll = new Event("scroll");
  fireEvent(viewport, scroll);
  expect(onScroll).toHaveBeenCalledExactlyOnceWith(scroll);
  expect(view.container.querySelector(".c-table-header")?.scrollLeft).toBe(81);
  view.rerender(<Table {...options} scrollbar={false}/>);
  expect(view.container.contains(viewport)).toBe(true);
  expect(viewport.scrollLeft).toBe(81);
  expect(viewport.classList.contains("c-scrollbar-container")).toBe(false);
  view.rerender(<Table {...options}/>);
  expect(viewport.parentElement?.classList.contains("c-scrollbar-type-embed")).toBe(true);
});

it("allocates virtual columns and the split header to the body's available width", () => {
  let available = 585;
  const widths = vi.spyOn(HTMLElement.prototype, "clientWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      if (this.classList.contains("c-table-body")) return available;
      return this.classList.contains("c-table-content") ? 600 : 0;
    });
  try {
    const props = {columns, data, maxHeight: 100, virtualListProps: {estimatedSize: 30}, pagination: false};
    const view = render(<Table {...props} scrollbar={{type: "track"}}/>);
    const header = view.container.querySelector<HTMLElement>(".c-table-header")!;
    const bodyTable = view.container.querySelector<HTMLTableElement>(".c-table-body table")!;
    expect(header.style.width).toBe("585px");
    expect(bodyTable.style.width).toBe("585px");
    available = 600;
    fireEvent(window, new Event("resize"));
    expect(header.style.width).toBe("600px");
    expect(bodyTable.style.width).toBe("600px");
  } finally {
    widths.mockRestore();
  }
});

it.each(["ltr", "rtl"] as const)("synchronizes the sticky pagination rail and releases it without overflow in %s", dir => {
  let total = 740;
  const port = (el: HTMLElement) => el.matches(".c-table-content, .c-table__sticky-scrollbar-viewport");
  const client = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(function(this: HTMLElement) {
    return port(this) ? 300 : 0;
  });
  const scroll = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockImplementation(function(this: HTMLElement) {
    return port(this) ? total : 0;
  });
  try {
    const view = render(<Table columns={columns} data={data} stickyHeader stickyPagination={0} dir={dir}/>);
    const rail = screen.getByRole("region", {name: "Scroll table horizontally"});
    const body = view.container.querySelector<HTMLElement>(".c-table-content")!;
    const sign = dir === "rtl" ? -1 : 1;
    body.scrollTo = vi.fn((options?: ScrollToOptions | number) => { body.scrollLeft = typeof options === "number" ? options : options?.left ?? 0; });
    body.scrollLeft = sign * 70;
    fireEvent.scroll(body);
    expect(rail.scrollLeft).toBe(sign * 70);
    fireEvent.scroll(rail);
    expect(body.scrollTo).not.toHaveBeenCalled();
    fireEvent.keyDown(rail, {key: "End"});
    expect(body.scrollLeft).toBe(sign * 440);
    fireEvent.scroll(body);
    expect(view.container.querySelector(".c-table-header")?.scrollLeft).toBe(sign * 440);
    fireEvent.keyDown(rail, {key: "Home"});
    fireEvent.keyDown(rail, {key: dir === "rtl" ? "ArrowLeft" : "ArrowRight"});
    expect(body.scrollLeft).toBe(sign * 40);
    total = 300;
    fireEvent(window, new Event("resize"));
    expect(screen.queryByRole("region", {name: "Scroll table horizontally"})).toBeNull();
  } finally {
    client.mockRestore();
    scroll.mockRestore();
  }
});

it("mounts complete overlapping row spans only when their group intersects the virtual window", () => {
  const data = Array.from({length:1000}, (_,n) => ({key:String(n), route:n, depot:n}));
  const view = render(<Table data={data} columns={[{dataIndex:"route"}, {dataIndex:"depot"}]}
    pagination={false} virtualListProps={{height:40, estimatedSize:20, fixedSize:true, buffer:0}}
    spanMethod={({rowIndex,columnIndex}) => {
      if (rowIndex===20 && columnIndex===0) return {rowspan:3};
      if (rowIndex===22 && columnIndex===1) return {rowspan:3};
    }}/>);
  const viewport = view.container.querySelector(".c-table-body")!;
  expect(view.container.querySelector("tbody[data-virtual-index='20']")).toBeNull();
  fireEvent.scroll(viewport, {target:{scrollTop:460}});
  const group = view.container.querySelector<HTMLTableSectionElement>("tbody[data-virtual-index='20']")!;
  expect(group.rows.length).toBe(5);
  expect(group.rows[0].cells[0].rowSpan).toBe(3);
  expect(group.rows[2].cells[0].rowSpan).toBe(3);
  expect(view.container.querySelectorAll("tbody[data-virtual-index] tr").length).toBeLessThan(10);
  fireEvent.scroll(viewport, {target:{scrollTop:1200}});
  expect(view.container.querySelector("tbody[data-virtual-index='20']")).toBeNull();
  expect(view.container.querySelector("tbody[data-virtual-index='60']")).toBeTruthy();
});

it("preserves a measured merged group's full height when scrolling past and back", () => {
  const bounds = vi.spyOn(HTMLTableSectionElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLTableSectionElement) {
      return new DOMRect(0, 0, 200, this.dataset.virtualCount === "3" ? 90 : this.tagName === "TBODY" ? 20 : 0);
    });
  try {
    const records = Array.from({length: 40}, (_, key) => ({key: String(key), route: key}));
    const view = render(<Table columns={[{dataIndex: "route"}]} data={records} pagination={false}
      virtualListProps={{height: 40, estimatedSize: 20, buffer: 0}}
      spanMethod={({rowIndex}) => rowIndex === 0 ? {rowspan: 3} : undefined}/>);
    const viewport = view.container.querySelector(".c-table-body")!;
    const firstVisible = () => viewport.querySelector<HTMLTableSectionElement>("tbody[data-virtual-index]")!;
    expect(firstVisible().rows.length).toBe(3);
    fireEvent.scroll(viewport, {target: {scrollTop: 90}});
    expect(firstVisible().dataset.virtualIndex).toBe("3");
    const spacer = firstVisible().previousElementSibling as HTMLTableSectionElement;
    expect(spacer.rows[0].cells[0].style.height).toBe("90px");
    fireEvent.scroll(viewport, {target: {scrollTop: 89}});
    expect(firstVisible().rows[0].cells[0].rowSpan).toBe(3);
  } finally {
    bounds.mockRestore();
  }
});

it("orders RTL cells using configured fixed sides while preserving explicit columns and native refs", () => {
  const ref = createRef<HTMLTableCellElement>();
  Table.Th.setPropsDefaults({column: {fixed: "left"}});
  Table.Td.setPropsDefaults({column: {fixed: "right"}});
  try {
    const view = render(<TableDirection.Provider value="rtl">
      <table><Table.Tbody><Table.Tr>
        <Table.Th>Left</Table.Th>
        <Table.Td column={{}}>Center</Table.Td>
        <Table.Td ref={ref}>Right</Table.Td>
      </Table.Tr></Table.Tbody></table>
    </TableDirection.Provider>);
    const cells = Array.from(view.getByRole("row").children);
    expect(cells.map(cell => cell.textContent)).toEqual(["Right", "Center", "Left"]);
    expect(ref.current).toBe(cells[0]);
    view.unmount();
    expect(ref.current).toBeNull();
  } finally {
    Table.Th.setPropsDefaults({column: undefined});
    Table.Td.setPropsDefaults({column: undefined});
  }
});

it("refreshes a retained column declaration when its configured title changes or resets", () => {
  const children = <Table.Column title="Delivery"><Table.Column dataIndex="depot" title={undefined}/></Table.Column>;
  const data = [{key: "1", depot: "North"}];
  const sheet = () => <Table pagination={false} data={data}>{children}</Table>;
  Table.Column.setPropsDefaults({title: "Location"});
  try {
    const view = render(sheet());
    expect(view.getByText("Location")).toBeTruthy();
    Table.Column.setPropsDefaults({title: "Warehouse"});
    view.rerender(sheet());
    expect(view.queryByText("Location")).toBeNull();
    expect(view.getByText("Warehouse")).toBeTruthy();
    Table.Column.setPropsDefaults({title: undefined});
    view.rerender(sheet());
    expect(view.queryByText("Warehouse")).toBeNull();
    expect(view.getByText("Delivery")).toBeTruthy();
    expect(view.getByText("North")).toBeTruthy();
  } finally {
    Table.Column.setPropsDefaults({title: undefined});
  }
});

it("resizes the built-in pager by keyboard while retaining the first visible record", () => {
  const page = vi.fn();
  const size = vi.fn();
  const rows = Array.from({ length: 12 }, (_, i) => ({ key: String(i), parcel: "Parcel " + (i + 1) }));
  const view = render(<Table data={rows} columns={[{ title: "Parcel", dataIndex: "parcel" }]}
    pagination={{ defaultValue: 5, defaultPageSize: 1, showPageSize: true, pageSizeOptions: [1, 2, 2, 4],
      onChange: page, onPageSizeChange: size }} />);
  const visible = () => view.getAllByRole("cell").map(cell => cell.textContent);
  expect(visible()).toEqual(["Parcel 5"]);
  const select = view.getByRole("combobox");
  for (let press = 0; press < 4; press++) fireEvent.keyDown(select, { key: "ArrowDown" });
  fireEvent.keyDown(select, { key: "Enter" });
  expect(visible()).toEqual(["Parcel 5", "Parcel 6", "Parcel 7", "Parcel 8"]);
  expect(page.mock.calls).toEqual([[2]]);
  expect(size.mock.calls).toEqual([[4]]);
});

it.each(["size first", "page first", "controlled"] as const)("keeps built-in pagination and table rows aligned (%s)", mode => {
  const events: string[] = [];
  const records = Array.from({ length: 105 }, (_, index) => ({ key: String(index), label: "Parcel " + (index + 1) }));
  const view = render(<Table data={records} columns={[{ dataIndex: "label", title: "Parcel" }]}
    pagination={{ showPageSize: true, pageSizeOptions: [10, 20], responsive: false, defaultValue: 4,
      ...(mode === "controlled" && { modelValue: 4, pageSize: 10 }),
      onChange: page => events.push("page-" + page),
      onPageSizeChange: size => events.push("size-" + size),
    }} />);
  const last = view.getByRole("button", { name: /11/ });
  fireEvent.keyDown(view.getByRole("combobox"), { key: "ArrowDown" });
  const size = view.getByRole("option", { name: /20/ });
  act(() => {
    if (mode !== "page first") size.click();
    last.click();
    if (mode === "page first") size.click();
  });
  expect(events).toEqual({
    "size first": ["size-20", "page-6"],
    "page first": ["page-11", "size-20", "page-6"],
    controlled: ["size-20", "page-11"],
  }[mode]);
  const first = mode === "controlled" ? 31 : 101;
  const count = mode === "controlled" ? 10 : 5;
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(
    Array.from({ length: count }, (_, index) => "Parcel " + (first + index)),
  );
  expect(view.getByRole("button", { current: "page" }).textContent).toBe(mode === "controlled" ? "4" : "6");
});

it("jumps table rows using the page size accepted by its built-in pager", () => {
  const events: string[] = [];
  const records = Array.from({ length: 105 }, (_, index) => ({ key: String(index), label: "Parcel " + (index + 1) }));
  const view = render(<Table data={records} columns={[{ dataIndex: "label", title: "Parcel" }]}
    pagination={{ showPageSize: true, showJumper: true, responsive: false, pageSizeOptions: [10, 50],
      defaultValue: 2, defaultPageSize: 50,
      onChange: page => events.push("page-" + page),
      onPageSizeChange: size => events.push("size-" + size),
    }} />);
  const input = view.getByRole("textbox", { name: "前往" }) as HTMLInputElement;
  fireEvent.keyDown(view.getByRole("combobox"), { key: "ArrowDown" });
  const size = view.getByRole("option", { name: /10/ });
  fireEvent.change(input, { target: { value: "9" } });
  act(() => {
    size.click();
    fireEvent.keyDown(input, { key: "Enter" });
  });
  expect(events).toEqual(["size-10", "page-9"]);
  expect(view.getAllByRole("cell").map(cell => cell.textContent)).toEqual(
    Array.from({ length: 10 }, (_, index) => "Parcel " + (81 + index)),
  );
  expect(input.value).toBe("9");
});

it.each([false, true])("carries onlyCurrent selection into actions on the accepted page (controlled=%s)", controlled => {
  const ref = createRef<TableInstance>();
  const change = vi.fn(), update = vi.fn();
  const view = render(<Table ref={ref} columns={[{ dataIndex: "name", title: "Name" }]}
    data={[
      { key: "a", name: "First" }, { key: "b", name: "Second" },
      { key: "c", name: "Third" }, { key: "d", name: "Fourth" },
    ]}
    pagination={controlled ? { modelValue: 1, pageSize: 2 } : { defaultPageSize: 2 }}
    rowSelection={{ onlyCurrent: true, showCheckedAll: true }} defaultSelectedKeys={["a"]}
    onSelectionChange={change} onSelectedKeysChange={update}
    renderPagination={scope => <button onClick={() => {
      scope.onChange(2);
      ref.current!.selectAll();
      ref.current!.select(controlled ? "b" : "d", false);
    }}>Select after page request</button>} />);
  fireEvent.click(view.getByRole("button", { name: "Select after page request" }));

  const expected = controlled ? [["a", "b"], ["a"]] : [[], ["c", "d"], ["c"]];
  expect(change.mock.calls.map(([keys]) => keys)).toEqual(expected);
  expect(update.mock.calls.map(([keys]) => keys)).toEqual(expected);
  expect(view.getAllByRole("cell").map(cell => cell.textContent).filter(Boolean))
    .toEqual(controlled ? ["First", "Second"] : ["Third", "Fourth"]);
  const checked = view.getAllByRole("checkbox").slice(1).map(node => (node as HTMLInputElement).checked);
  expect(checked).toEqual([true, false]);
});

it.each([true, false])("clears the previous page before proposing controlled selection (accepted=%s)", accept => {
  const data = [
    { key: "a", name: "First" }, { key: "b", name: "Second" },
    { key: "c", name: "Third" }, { key: "d", name: "Fourth", disabled: true },
  ];
  const ref = createRef<TableInstance>();
  const change = vi.fn();
  const update = vi.fn();

  function Fixture() {
    const [keys, setKeys] = useState<TableRowKey[]>(["a"]);
    return <Table ref={ref} data={data} columns={[{ dataIndex: "name" }]}
      pagination={{ defaultPageSize: 2 }} rowSelection={{ onlyCurrent: true }}
      selectedKeys={keys}
      onSelectionChange={change}
      onSelectedKeysChange={next => {
        update(next);
        if (accept) setKeys(next);
      }}
      renderPagination={scope => <button onClick={() => {
        scope.onChange(2);
        ref.current!.selectAll();
      }}>Select the next page</button>} />;
  }

  const view = render(<Fixture />);
  fireEvent.click(view.getByRole("button", { name: "Select the next page" }));
  expect(change.mock.calls).toEqual([[[]], [["c"]]]);
  expect(update.mock.calls).toEqual(change.mock.calls);
  const third = view.getByText("Third").closest("tr")!;
  const checkbox = within(third).getByRole("checkbox") as HTMLInputElement;
  expect(checkbox.checked).toBe(accept);

  act(() => ref.current!.select("c"));
  expect(update).toHaveBeenLastCalledWith(accept ? ["c"] : ["a", "c"]);
});

it("keeps the row selection independent of callback payload edits", () => {
  const ref = createRef<TableInstance>();
  const events: [string, unknown[]][] = [];
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    rowSelection={{}} pagination={false}
    onSelect={keys => {
      events.push(["select", [...keys]]);
      keys.splice(0, keys.length, "scratch");
    }}
    onSelectionChange={keys => {
      events.push(["change", [...keys]]);
      keys.push("temporary");
    }}
    onSelectedKeysChange={keys => {
      events.push(["update", [...keys]]);
      keys.length = 0;
    }} />);
  const boxes = view.getAllByRole("checkbox").map(node => node as HTMLInputElement);
  fireEvent.click(boxes[0]);
  expect(boxes.map(box => box.checked)).toEqual([true, false]);
  act(() => ref.current!.select("b"));
  expect(events).toEqual([
    ["select", ["a"]], ["change", ["a"]], ["update", ["a"]],
    ["change", ["a", "b"]], ["update", ["a", "b"]],
  ]);
  expect(boxes.map(box => box.checked)).toEqual([true, true]);
});

it.each([false, true])("captures default row keys at initialization (nested defaults=%s)", nested => {
  const initial = ["a"];
  const update = vi.fn(), ref = createRef<TableInstance>();
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    rowSelection={nested ? { defaultSelectedRowKeys: initial } : {}}
    defaultSelectedKeys={nested ? undefined : initial} onSelectedKeysChange={update} />);
  const boxes = view.getAllByRole("checkbox").map(node => node as HTMLInputElement);
  initial.splice(0, initial.length, "external");
  act(() => ref.current!.select("b"));
  expect(update).toHaveBeenCalledExactlyOnceWith(["a", "b"]);
  expect(boxes.map(box => box.checked)).toEqual([true, true]);
});

it.each([false, true])("keeps expanded rows independent of default and callback array edits (nested defaults=%s)", nested => {
  const initial = ["a"];
  const events: [string, unknown[]][] = [];
  const ref = createRef<TableInstance>();
  const data = [{ key: "a", name: "First" }, { key: "b", name: "Second" }];
  const view = render(<Table ref={ref} data={data} columns={[{ dataIndex: "name", title: "Name" }]}
    pagination={false} defaultExpandedKeys={nested ? undefined : initial}
    expandable={{ defaultExpandedRowKeys: nested ? initial : undefined, expandedRowRender: row => "Details " + row.key }}
    onExpandedChange={keys => {
      events.push(["change", [...keys]]);
      keys.unshift("scratch");
    }}
    onExpandedKeysChange={keys => {
      events.push(["update", [...keys]]);
      keys.length = 0;
    }} />);
  expect(view.getByText("Details a")).toBeTruthy();
  initial.splice(0, initial.length, "external");
  act(() => ref.current!.expand("b"));
  expect(view.getByText("Details a")).toBeTruthy();
  expect(view.getByText("Details b")).toBeTruthy();
  act(() => ref.current!.expand("a", false));
  expect(view.queryByText("Details a")).toBeNull();
  expect(view.getByText("Details b")).toBeTruthy();
  expect(events).toEqual([
    ["change", ["a", "b"]], ["update", ["a", "b"]],
    ["change", ["b"]], ["update", ["b"]],
  ]);
});

it("isolates filter callback arrays while sorting and paging through the accepted records", () => {
  const ref = createRef<TableInstance>();
  const active = ["active"];
  const data = [
    { key: "west", zone: "west", state: "active", rank: 5 },
    { key: "east", zone: "east", state: "active", rank: 10 },
    { key: "inactive", zone: "east", state: "inactive", rank: 20 },
  ];
  const columns: TableColumnData[] = [
    { dataIndex: "zone", filterable: { defaultFilteredValue: ["west"], filter: (values, row) => values.includes(row.zone) } },
    { dataIndex: "state", filterable: { filteredValue: active, filter: (values, row) => values.includes(row.state) } },
    { dataIndex: "rank", sortable: { defaultSortOrder: "descend", sortDirections: ["descend", "ascend"] } },
  ];
  const events: unknown[] = [];
  const view = render(<Table ref={ref} columns={columns} data={data} pagination={{ defaultPageSize: 1 }}
    renderPagination={({ onChange }) => <button onClick={() => onChange(2)}>Next page</button>}
    onFilterChange={(_field, requested, effective?: Record<string, string[]>) => {
      requested.push("absent");
      effective?.state.splice(0, 1, "inactive");
    }}
    onSorterChange={(_field, _direction, effective?: { direction: "ascend" | "descend" }) => {
      if (effective) effective.direction = "ascend";
    }}
    onChange={(current, extra, all) => {
      events.push({
        type: extra.type,
        keys: current.map(row => row.key),
        order: all?.map(row => row.key),
        zone: extra.filters?.zone?.slice(),
        state: extra.filters?.state?.slice(),
      });
      extra.filters?.zone?.push("absent");
      extra.filters?.state?.splice(0, 1, "inactive");
    }} />);
  const visibleRanks = () => [...view.container.querySelectorAll("tbody tr td:nth-child(3)")].map(cell => cell.textContent);

  expect(visibleRanks()).toEqual(["5"]);
  act(() => ref.current?.clearFilters("zone"));
  expect(visibleRanks()).toEqual(["10"]);
  fireEvent.click(view.getByRole("button", { name: "Next page" }));
  expect(visibleRanks()).toEqual(["5"]);
  act(() => ref.current?.resetSorters());
  expect(visibleRanks()).toEqual(["5"]);
  expect(events).toEqual([
    { type: "filter", keys: ["east"], order: ["east", "west"], zone: [], state: ["active"] },
    { type: "pagination", keys: ["west"], order: ["east", "west"], zone: [], state: ["active"] },
    { type: "sorter", keys: ["west"], order: ["east", "west"], zone: [], state: ["active"] },
  ]);
  expect(active).toEqual(["active"]);
});
