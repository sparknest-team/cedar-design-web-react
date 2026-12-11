export default function BasicSelection() {
  return (
    <CSpace direction="column">
      <CSelect
        aria-label="基础单选示例"
        style={{ width: 240 }}
        placeholder="Please select ..."
        defaultValue="Shanghai"
        clearable
        options={["Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true }]}
      />
    </CSpace>
  );
}
