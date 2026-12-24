const cities = [
  { value: "Beijing", label: "北京" },
  { value: "Shanghai", label: "上海" },
  { value: "Guangzhou", label: "广州" },
  { value: "Shenzhen", label: "深圳" },
];

export default function ButtonGroup() {
  return <CSpace direction="column" size="md">
    <CRadio.Group variant="enclosed" defaultValue="Beijing">
      {cities.map(city => <CRadio key={city.value} value={city.value}>{city.label}</CRadio>)}
    </CRadio.Group>
    <CRadio.Group variant="capsule" defaultValue="Beijing">
      {cities.map(city => <CRadio key={city.value} value={city.value}>{city.label}</CRadio>)}
    </CRadio.Group>
  </CSpace>;
}
