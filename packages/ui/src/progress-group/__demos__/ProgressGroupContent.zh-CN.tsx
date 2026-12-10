const items = [
  { label: "设计稿", value: 18, color: "#165dff", tip: "设计稿占用 18 GB" },
  { label: "组件", value: 36, color: "#722ed1" },
  { label: "测试", value: 20, color: "#0fc6c2" },
];

export default function ProgressGroupContent() {
  return (
    <CProgressGroup items={items} showText style={{ maxWidth: 520 }}
      renderText={({ value, max }) => `已使用 ${value} / ${max} GB`}
      renderTooltip={({ item, percent }) => `${item.label} · ${item.value} GB · ${Math.round(percent)}%`}
      slots={{ "item-trailing": ({ item }) => `${item.value} GB` }} />
  );
}
