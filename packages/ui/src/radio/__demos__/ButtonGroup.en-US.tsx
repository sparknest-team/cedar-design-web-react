export default function ButtonGroup() {
  const cities = ["Beijing", "Shanghai", "Guangzhou", "Shenzhen"];
  return <CSpace direction="column" size="md">
    <CRadio.Group variant="enclosed" defaultValue="Beijing">
      {cities.map(value => <CRadio key={value} value={value}>{value}</CRadio>)}
    </CRadio.Group>
    <CRadio.Group variant="capsule" defaultValue="Beijing">
      {cities.map(value => <CRadio key={value} value={value}>{value}</CRadio>)}
    </CRadio.Group>
  </CSpace>;
}
