export default function RadioDemo() {
  return <CSpace wrap size="lg">
    <CRadio value="radio">单选框</CRadio>
    <CRadio value="disabled radio" defaultChecked="disabled radio" disabled>禁用单选框</CRadio>
    <CRadio.Group variant="enclosed">
      <CRadio value="rounded1">选项一</CRadio>
      <CRadio value="rounded">选项二</CRadio>
      <CRadio value="capsule">选项三</CRadio>
    </CRadio.Group>
  </CSpace>;
}
