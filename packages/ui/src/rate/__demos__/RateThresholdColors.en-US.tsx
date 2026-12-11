export default function RateThresholdColors() {
  return (
    <CSpace direction="column">
      <CRate color="red" />
      <CRate color={{ 2: "red", 4: "green", 5: "blue" }} />
    </CSpace>
  );
}
