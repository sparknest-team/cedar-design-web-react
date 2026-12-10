const items = [
  { label: "系统", value: 24, color: "#64748b" },
  { label: "应用", value: 8, color: "#f53f3f" },
  { label: "多媒体", value: 42, color: "#00b42a" },
];

export default function ProgressGroupBasic() {
  return (
    <CProgressGroup items={items} max={128} showText style={{ maxWidth: 520 }} />
  );
}
