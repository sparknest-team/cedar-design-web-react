const items = [
  { label: "系统", value: 24, color: "#64748b" },
  { label: "应用", value: 18, color: "#f53f3f" },
  { label: "媒体", value: 32, color: "#00b42a" },
];

export default function ProgressGroupDirection() {
  return (
    <CSpace wrap size="64px" align="flex-start">
      <CProgressGroup items={items} showText style={{ width: 420 }} />
      <CProgressGroup items={items} orientation="vertical" size="lg" showText style={{ height: 220 }} />
    </CSpace>
  );
}
