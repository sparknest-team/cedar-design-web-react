import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";

interface OverviewRow {
  kind: string;
  example: string;
  note: string;
}

const columns: TableColumnData<OverviewRow>[] = [
  { title: "Capability", dataIndex: "kind" },
  { title: "Example", dataIndex: "example" },
  { title: "Description", dataIndex: "note" },
];

const data: OverviewRow[] = [
  {
    kind: "Preset color",
    example: "c-bg-primary / c-text-success",
    note: "Requires @cedar-design/preset-*-react",
  },
  {
    kind: "Preset font size",
    example: "c-text-xs / c-text-lg",
    note: "Mapped to --c-font-size-*",
  },
  {
    kind: "Preset breakpoint",
    example: "sm: / md: / lg: / xl:",
    note: "Aligned with Cedar design breakpoints",
  },
  {
    kind: "Fixed utilities",
    example: "c-content-primary / c-surface-muted",
    note: "Built-in semantic colors without Uno/TW",
  },
];

export default function AtomicOverviewDemo() {
  return (
    <CSpace direction="column" block size="md">
      <CAlert status="info">
        Presets inject the theme at build time, while fixed utilities ship ready-to-use CSS. Both can be used together.
      </CAlert>
      <CTable rowKey="kind" columns={columns} data={data} pagination={false} />
    </CSpace>
  );
}
