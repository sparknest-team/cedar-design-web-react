const disabledCity = { value: "Disabled", label: "Disabled", disabled: true };
const cities = ["Beijing", "Shanghai", "Guangzhou", disabledCity, "Shenzhen", "Chengdu", "Wuhan"];
const coloredCities = [
  "Beijing", { value: "Shanghai", label: "Shanghai", tagProps: { color: "red" } },
  "Guangzhou", disabledCity, "Shenzhen", "Wuhan",
];

export default function MultipleSelection() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect
        aria-label="多选城市"
        style={{ width: 360 }}
        placeholder="Please select ..."
        multiple
        scrollbar
        defaultValue={["Beijing", "Shanghai"]}
        options={coloredCities}
      />
      <CSelect
        aria-label="最多显示两个标签"
        style={{ width: 360 }}
        placeholder="Please select ..."
        multiple
        scrollbar
        clearable
        maxTagCount={2}
        defaultValue={["Beijing", "Shanghai", "Guangzhou"]}
        options={cities}
      />
    </CSpace>
  );
}
