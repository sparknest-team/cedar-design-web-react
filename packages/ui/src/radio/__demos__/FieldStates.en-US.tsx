export default function FieldStates() {
  return <div style={{ display: "grid", gap: 12 }}>
    <CRadio aria-label="Disabled" value="a" defaultValue="a" disabled>Disabled</CRadio>
    <CRadio aria-label="Read only" value="b" defaultValue="b" readOnly>Read only</CRadio>
    <CRadio aria-label="Error state" value="c" status="danger">Error state</CRadio>
  </div>;
}
