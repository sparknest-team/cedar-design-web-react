export default function HandleElevation() {
  return <CSpace wrap>
    <CSwitch ripple={false} handleElevation={false} aria-label="No ripple or shadow" />
    <CSwitch handleElevation={4} aria-label="Elevated handle" />
  </CSpace>;
}
