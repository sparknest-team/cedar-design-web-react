import { useEffect, useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";

interface BreakpointRow {
  prefix: string;
  min: string;
  cls: string;
}

const columns: TableColumnData<BreakpointRow>[] = [
  { title: "前缀", dataIndex: "prefix" },
  { title: "最小宽度", dataIndex: "min" },
  { title: "示例类", dataIndex: "cls" },
];

const rows: BreakpointRow[] = [
  { prefix: "sm:", min: "768px", cls: "sm:c-bg-info" },
  { prefix: "md:", min: "992px", cls: "md:c-bg-warning" },
  { prefix: "lg:", min: "1200px", cls: "lg:c-bg-danger" },
  { prefix: "xl:", min: "1920px", cls: "xl:c-bg-success" },
];

function resolveActiveBreakpoint(width: number) {
  if (width >= 1920) return "xl (1920px)";
  if (width >= 1200) return "lg (1200px)";
  if (width >= 992) return "md (992px)";
  if (width >= 768) return "sm (768px)";
  return "base (< sm)";
}

export default function AtomicBreakpointsDemo() {
  const [width, setWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 0));

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <CSpace direction="column" block size="md">
      <div style={{ fontSize: 13, color: "var(--c-sys-color-content-tertiary)" }}>
        缩小浏览器窗口可观察当前命中的断点；类名形如 <code>sm:c-bg-info</code>。
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
          padding: "12px 16px",
          borderRadius: 4,
          background: "var(--c-sys-color-action-primary)",
          color: "#fff",
        }}
      >
        <div style={{ opacity: 0.85, fontSize: 13 }}>当前 ≥</div>
        <strong style={{ fontSize: 18 }}>{resolveActiveBreakpoint(width)}</strong>
      </div>
      <CTable rowKey="prefix" columns={columns} data={rows} pagination={false} />
    </CSpace>
  );
}
