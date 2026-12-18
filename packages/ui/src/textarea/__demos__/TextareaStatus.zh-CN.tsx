export default function DemoTextareaStatus() {
  return (
    <CSpace direction="column" size="lg" block>
      <CTextarea placeholder="默认描边外观" />
      <CTextarea variant="filled" placeholder="填充外观" />
      <CTextarea variant="standard" placeholder="标准外观" />
      <CTextarea defaultValue="Readonly value" readOnly />
      <CTextarea placeholder="Disabled status" disabled />
      <CTextarea placeholder="Error status" status="danger" />
    </CSpace>
  );
}
