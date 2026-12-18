const regions = [{
  value: "east",
  label: "East region",
  children: [
    { value: "port", label: "Port depot" },
    { value: "hub", label: "Central depot" },
  ],
}];

export default function FieldStates() {
  return <div style={{ display: "grid", gap: 12 }}>
    <CCascader editMode="direct" aria-label="Disabled" placeholder="Disabled" options={regions} disabled />
    <CCascader editMode="direct" aria-label="Read only" options={regions} defaultValue="port" readOnly />
    <CCascader editMode="direct" aria-label="Error" placeholder="Choose an available depot" options={regions} status="danger" />
    <CCascader editMode="direct" aria-label="Loading" placeholder="Loading" options={regions} loading />
  </div>;
}
