import "@cedar-design/ui-react/style";

export default function AtomicUsageDemo() {
  const title = "仓库冷却系统滤芯与配件补货配送单";
  return (
    <section aria-label="紧凑配送列表行">
      <div className="c-fill-1" style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--c-sys-space-4)",
        padding: "var(--c-sys-space-4)",
        maxWidth: 260,
      }}>
        <span className="c-text-1" title={title} style={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>{title}</span>
        <span className="c-text-2" style={{ flexShrink: 0 }}>运输中</span>
      </div>
    </section>
  );
}
