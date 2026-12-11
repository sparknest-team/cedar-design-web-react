import { semanticStatuses } from "@cedar-design/ui-react";

export default function ButtonExample() {
  return <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
    {semanticStatuses.map(status => <CButton key={status} status={status}>{status}</CButton>)}
  </div>;
}
