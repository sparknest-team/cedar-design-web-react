export default function ButtonGroup() {
  return <CRadio.Group variant="button">
    {["Beijing", "Shanghai", "Guangzhou", "Shenzhen"].map(value => <CRadio key={value} value={value}>{value}</CRadio>)}
  </CRadio.Group>;
}
