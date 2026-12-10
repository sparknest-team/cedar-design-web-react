export default function HandleElevation() {
  return <CSpace wrap>
    <CSwitch ripple={false} handleElevation={false} aria-label="无水波和阴影" />
    <CSwitch handleElevation={4} aria-label="带阴影的滑块" />
  </CSpace>;
}
