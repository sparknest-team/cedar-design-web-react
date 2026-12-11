const cities = ["Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true }];

export default function SelectedSummary() {
  return (
    <CSelect
      aria-label="Select a city"
      style={{ width: 320 }}
      placeholder="Please select ..."
      defaultValue="Beijing"
      options={cities}
      renderLabel={option => <span><CIconPlus aria-hidden="true" />{option.label}</span>}
    />
  );
}
