const cities = [
  "Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen", "Wuhan",
];

export default function SelectMenuRegions() {
  return (
    <CSelect
      aria-label="带页头的多选城市"
      placeholder="Please select ..."
      defaultValue={["Beijing"]}
      multiple
      style={{ width: 360 }}
      options={cities}
      header={<div style={{ padding: "6px 12px" }}><CCheckbox value="1">全选</CCheckbox></div>}
    />
  );
}
