const items = [
  { label: "系统", value: 24, color: "#64748b" },
  { label: "应用", value: 18, color: "#f53f3f" },
  { label: "媒体", value: 32, color: "#00b42a" },
];

export default function ProgressGroupCircular() {
  return (
    <CSpace wrap size="48px" align="flex-start">
      <CProgressGroup mode="circle" items={items} showText />
      <CProgressGroup mode="circle" items={items} circleSize={168} strokeWidth={12} showText
        renderText={({ value, max }) => (
          <div style={{ textAlign: "center" }}>
            <strong>{value}</strong><br /><small>/ {max} GB</small>
          </div>
        )} />
    </CSpace>
  );
}
