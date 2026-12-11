export default function CustomControl() {
  return <CRadio.Group aria-label="配送速度" defaultValue="standard"
    renderRadio={({ checked }) => <span aria-hidden="true">{checked ? "●" : "○"}</span>}>
    <CRadio value="standard">标准</CRadio>
    <CRadio value="express">加急</CRadio>
  </CRadio.Group>;
}
