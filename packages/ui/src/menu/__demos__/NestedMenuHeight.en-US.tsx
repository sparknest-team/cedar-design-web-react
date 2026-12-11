import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const months = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: `Month ${index + 1}`,
}));
const options = [{ value: "month", label: "Export by month", children: months }, ...months];

export default function NestedMenuHeight() {
  const [limit, setLimit] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label><input type="checkbox" checked={limit} onChange={event => setLimit(event.target.checked)} />
          Limit to 144 pixels</label>
        <CMenu options={options} popupMaxHeight={limit ? 144 : false} submenuTrigger="click">
          <CButton>Choose a month</CButton>
        </CMenu>
      </div>
    </CConfigProvider>
  );
}
