export default function InputTagCustomLabel() {
  const items = [
    { value: 1, label: "常温" },
    { value: 2, label: "冷藏" },
  ];
  return (
    <CSpace direction="column" size={12}>
      <CInputTag
        aria-label="格式化标签"
        options={items}
        defaultValue={[2]}
        formatLabel={(data) => String(data.label ?? data.value).toUpperCase()}
      />
      <CInputTag
        aria-label="自定义内容标签"
        options={items}
        defaultValue={[1, 2]}
        renderLabel={(data) => <strong>{String(data.label ?? data.value)}</strong>}
      />
    </CSpace>
  );
}
