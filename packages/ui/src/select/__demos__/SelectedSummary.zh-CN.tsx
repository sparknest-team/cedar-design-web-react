const cities = ["Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true }];

export default function SelectedSummary() {
  return (
    <CSelect
      aria-label="选择城市"
      style={{ width: 320 }}
      placeholder="Please select ..."
      defaultValue="Beijing"
      options={cities}
      renderLabel={option => <span><CIconPlus aria-hidden="true" />{option.label}</span>}
    />
  );
}
