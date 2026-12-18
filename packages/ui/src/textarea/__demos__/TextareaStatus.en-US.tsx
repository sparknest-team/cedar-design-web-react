export default function DemoTextareaStatus() {
  return (
    <CSpace direction="column" size="lg" block>
      <CTextarea placeholder="Default outlined appearance" />
      <CTextarea variant="filled" placeholder="Filled appearance" />
      <CTextarea variant="standard" placeholder="Standard appearance" />
      <CTextarea defaultValue="Readonly value" readOnly />
      <CTextarea placeholder="Disabled status" disabled />
      <CTextarea placeholder="Error status" status="danger" />
    </CSpace>
  );
}
