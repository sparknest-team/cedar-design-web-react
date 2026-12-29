import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";

interface OverviewRow {
  kind: string;
  example: string;
  note: string;
}

const columns: TableColumnData<OverviewRow>[] = [
  { title: "能力", dataIndex: "kind" },
  { title: "例子", dataIndex: "example" },
  { title: "说明", dataIndex: "note" },
];

const data: OverviewRow[] = [
  {
    kind: "Preset 颜色",
    example: "c-bg-primary / c-text-success",
    note: "需配置 @cedar-design/preset-*-react",
  },
  {
    kind: "Preset 字号",
    example: "c-text-xs / c-text-lg",
    note: "挂 --c-font-size-*",
  },
  {
    kind: "Preset 断点",
    example: "sm: / md: / lg: / xl:",
    note: "数值与设计对齐",
  },
  {
    kind: "固定 Utilities",
    example: "c-content-primary / c-surface-muted",
    note: "内置语义色，不经 Uno/TW",
  },
];

export default function AtomicOverviewDemo() {
  return (
    <CSpace direction="column" block size="md">
      <CAlert status="info">
        Preset 在构建期注入主题；固定工具类是现成 CSS。二者可同时使用。
      </CAlert>
      <CTable rowKey="kind" columns={columns} data={data} pagination={false} />
    </CSpace>
  );
}
