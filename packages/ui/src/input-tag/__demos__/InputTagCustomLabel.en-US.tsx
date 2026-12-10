export default function InputTagCustomLabel() {
  const items = [
    { value: 1, label: "Ambient" },
    { value: 2, label: "Chilled" },
  ];
  return (
    <CSpace direction="column" size={12}>
      <CInputTag
        aria-label="Formatted tags"
        options={items}
        defaultValue={[2]}
        formatLabel={(data) => String(data.label ?? data.value).toUpperCase()}
      />
      <CInputTag
        aria-label="Rendered tags"
        options={items}
        defaultValue={[1, 2]}
        renderLabel={(data) => <strong>{String(data.label ?? data.value)}</strong>}
      />
    </CSpace>
  );
}
