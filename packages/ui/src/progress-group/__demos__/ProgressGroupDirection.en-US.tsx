const items = [
  { label: "System", value: 24, color: "#64748b" },
  { label: "Application", value: 18, color: "#f53f3f" },
  { label: "Media", value: 32, color: "#00b42a" },
];

export default function ProgressGroupDirection() {
  return (
    <CSpace wrap size="64px" align="flex-start">
      <CProgressGroup items={items} showText style={{ width: 420 }} />
      <CProgressGroup items={items} orientation="vertical" size="lg" showText style={{ height: 220 }} />
    </CSpace>
  );
}
