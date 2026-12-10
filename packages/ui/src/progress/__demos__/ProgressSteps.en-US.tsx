export default function ProgressSteps() {
  return (
    <CSpace direction="column" size="16px">
      <CProgress steps={5} percent={40} />
      <CProgress steps={10} percent={75} status="warning" size="lg" />
      <CProgress steps={5} percent={100} />
    </CSpace>
  );
}
