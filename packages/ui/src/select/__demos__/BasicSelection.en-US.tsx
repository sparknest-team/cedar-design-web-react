export default function BasicSelection() {
  return (
    <CSpace direction="column">
      <CSelect
        aria-label="Basic single selection"
        style={{ width: 240 }}
        placeholder="Please select ..."
        defaultValue="Shanghai"
        clearable
        options={["Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true }]}
      />
    </CSpace>
  );
}
