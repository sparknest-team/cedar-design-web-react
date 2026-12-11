const groups = [
  { name: "Group-1", cities: ["Beijing", "Shanghai"] },
  { name: "Group-2", cities: ["Guangzhou", "Disabled", "Shenzhen"] },
  { name: "Group-3", cities: ["Chengdu", "Wuhan"] },
];

export default function SelectCityGroups() {
  const options = groups.map(({ name, cities }) => (
    <CSelect.OptGroup key={name} label={name}>
      {cities.map(city => (
        <CSelect.Option key={city} value={city} disabled={city === "Disabled"}>{city}</CSelect.Option>
      ))}
    </CSelect.OptGroup>
  ));

  return (
    <CSpace direction="column" size="lg">
      <CSelect aria-label="按分组单选城市" placeholder="Please select ..." style={{ width: 320 }}>{options}</CSelect>
      <CSelect aria-label="按分组多选城市" placeholder="Please select ..." style={{ width: 320 }} multiple>{options}</CSelect>
    </CSpace>
  );
}
