export default function CustomControl() {
  return <CRadio.Group aria-label="Shipping speed" defaultValue="standard"
    renderRadio={({ checked }) => <span aria-hidden="true">{checked ? "●" : "○"}</span>}>
    <CRadio value="standard">Standard</CRadio>
    <CRadio value="express">Express</CRadio>
  </CRadio.Group>;
}
