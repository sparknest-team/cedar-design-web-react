export default function LoadingRegions() {
  return (
    <CSpace direction="column" size="lg" style={{ width: 320 }}>
      <CCascader options={[]} placeholder="Please select ..." loading />
    </CSpace>
  );
}
