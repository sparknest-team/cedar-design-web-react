const items = [
  { label: "Design mockup", value: 18, color: "#165dff", tip: "Design asset usage 18 GB" },
  { label: "Component", value: 36, color: "#722ed1" },
  { label: "Test", value: 20, color: "#0fc6c2" },
];

export default function ProgressGroupContent() {
  return (
    <CProgressGroup items={items} showText style={{ maxWidth: 520 }}
      renderText={({ value, max }) => `Used ${value} / ${max} GB`}
      renderTooltip={({ item, percent }) => `${item.label} · ${item.value} GB · ${Math.round(percent)}%`}
      slots={{ "item-trailing": ({ item }) => `${item.value} GB` }} />
  );
}
