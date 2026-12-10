const items = [
  { label: "System", value: 24, color: "#64748b" },
  { label: "Application", value: 8, color: "#f53f3f" },
  { label: "Multimedia", value: 42, color: "#00b42a" },
];

export default function ProgressGroupBasic() {
  return (
    <CProgressGroup items={items} max={128} showText style={{ maxWidth: 520 }} />
  );
}
