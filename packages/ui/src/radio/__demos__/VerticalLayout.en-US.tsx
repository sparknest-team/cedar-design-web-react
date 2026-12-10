export default function VerticalLayout() {
  return <CRadio.Group orientation="vertical">
    {["A", "B", "C", "D"].map(value => <CRadio key={value} value={value}>{value}</CRadio>)}
  </CRadio.Group>;
}
