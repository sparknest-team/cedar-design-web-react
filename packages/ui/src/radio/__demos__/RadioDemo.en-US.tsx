export default function RadioDemo() {
  return <CSpace wrap size="lg">
    <CRadio value="radio">Radio</CRadio>
    <CRadio value="disabled radio" defaultChecked="disabled radio" disabled>Disabled Radio</CRadio>
    <CRadio.Group variant="enclosed">
      <CRadio value="rounded1">Rounded1</CRadio>
      <CRadio value="rounded">Rounded</CRadio>
      <CRadio value="capsule">Capsule</CRadio>
    </CRadio.Group>
  </CSpace>;
}
