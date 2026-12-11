# Virtual scrolling table

[React API reference](./API.en-US.md)

Use `renderSummaryCell` to customize the content of summary rows. It receives the summary record, column and summary-row index. [Page subtotal example](./__demos__/CustomCell.en-US.tsx).

Use `renderHead` to customize the visible `<thead>`. Spread the supplied props to retain the generated header rows and sticky behavior. Return `null` to use the default header.

Use `renderHeaderCellElement` to customize a native column header. Spread the supplied `props` to keep the generated ID, column span and sort or resize controls. Return `null` to use the default header. For a split table, `surface` identifies the visible header, data header or summary header. Hidden headers use the renderer’s explicit accessible name or label reference and only the visible header renders controls. [Custom header example](./__demos__/CustomHeader.en-US.tsx).

Use `renderCellElement` to customize the native `<td>` of a data or summary cell. Spread the supplied `props` to retain content, spans, events and header references. An explicit `headers` value must reference header IDs in the same table. [Custom cell example](./__demos__/CustomCell.en-US.tsx).

Use `renderRow` with `record`, `rowIndex`, and `props` to customize data, nested and summary rows. Spread the supplied props onto a native `<tr>` to preserve cells and table events. Virtual tables omit automatic row positions while this renderer is present. [Custom row example](./__demos__/CustomRow.en-US.tsx).

Use `renderBody` to customize the generated `<tbody>` for both normal and virtual tables. Spread the supplied props onto the native body to preserve rows, measurements and striping. A virtual table calls the renderer for each mounted row group. With a custom body, the table omits its automatic virtual row count and indices and keeps the cell-to-header associations. [Custom body example](./__demos__/CustomBody.en-US.tsx).

Virtual scrolling mounts the visible window and any complete row spans that intersect it. Overlapping spans share a native row group.

Scroll through 200 bins or select the Stock header to sort them.

Drag the edge of the Bin header to resize it. Focus its separator and press an arrow key to adjust by 10px, hold Shift to adjust by 50px, or press Home to set the width to 40px.

```tsx
import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { type TableColumnData } from "@cedar-design/ui-react/table";

const bins = Array.from({ length: 200 }, (_, index) => ({
  key: String(index + 1),
  bin: `Bin ${index + 1}`,
  stock: 200 - index,
  expand: `Inventory check ${index + 1}`,
}));
const columns: TableColumnData[] = [
  { dataIndex: "bin", title: "Bin" },
  { dataIndex: "stock", title: "Stock", sortable: { sortDirections: ["ascend", "descend"] } },
];

export default function WarehouseInventory() {
  const [shortList, setShortList] = useState(false);
  const [externalPager, setExternalPager] = useState(false);
  const [pagerHost, setPagerHost] = useState<HTMLDivElement | null>(null);
  const [stickyPager, setStickyPager] = useState(false);
  const [customScrollbar, setCustomScrollbar] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Warehouse inventory">
        <label>
          <input type="checkbox" checked={shortList} onChange={(event) => setShortList(event.target.checked)} />
          Show only the first two bins
        </label>
        <label>
          <input type="checkbox" checked={customScrollbar} onChange={event => setCustomScrollbar(event.target.checked)}/>
          Use custom scrollbar
        </label>
        <label>
          <input type="checkbox" checked={stickyPager} onChange={event => setStickyPager(event.target.checked)}/>
          Pin pagination
        </label>
        {stickyPager && <label>
          <input type="checkbox" checked={externalPager} onChange={event => setExternalPager(event.target.checked)}/>
          Move pagination outside the table
        </label>}
        <CTable paginationLeft={<label>Inventory note <input /></label>}
          scrollbar={customScrollbar && { type: "track" }} columnResizable maxHeight={240} data={shortList ? bins.slice(0, 2) : bins} columns={columns} stickyPagination={stickyPager} pagination={stickyPager && {pageSize: 20, container: externalPager ? pagerHost ?? undefined : undefined}} expandable={{}} stickyHeader={12}
          virtualListProps={{ estimatedSize: 36, buffer: 2 }} />
        <div ref={setPagerHost} />
      </section>
    </CConfigProvider>
  );
}
```

Import `tableProps` from `@cedar-design/ui-react/table` to inspect the defaults. Set application defaults with `Table.setPropsDefaults`. Props passed to a table take precedence.

`components.operations` receives the enabled drag handle, expansion and selection columns as `dragHandle`, `expand` and `selection`. Return the columns in the order they should appear. A custom column’s `render` function receives the original row.

Attach the ref to `Table` for imperative operations. `Table.Column` declares a column. Its React ref target type, `TableColumnInstance`, resolves to `never`.
