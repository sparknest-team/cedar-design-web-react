# Shipment progress

When steps are rendered through a React portal, horizontal arrow keys follow the nearest DOM direction or the direction supplied by ConfigProvider. Changing direction updates keyboard navigation immediately. Arrow keys move focus. Enter or Space selects the focused step.

Pass 0-based `value` for controlled state. Activation calls `onChange` with the proposed index, then `onChange` with the next index, previous index, and native event.

```tsx
import { useState } from "react";
import { type StepsType } from "@cedar-design/ui-react/steps";

export default function ShipmentProgress() {
  const [current, setCurrent] = useState(1);
  const [type, setType] = useState<StepsType>("default");
  return (
    <>
      <CFormItem layout="vertical" size="sm" label="Step appearance">
        <CSelect
          aria-label="Step appearance"
          clearable={false}
          value={type}
          options={[
            { label: "Default", value: "default" },
            { label: "Arrow", value: "arrow" },
            { label: "Dot", value: "dot" },
            { label: "Navigation", value: "navigation" },
          ]}
          onChange={value => setType(value as StepsType)}
        />
      </CFormItem>
      <CSteps type={type} aria-label="Shipment progress" value={current} changeable onChange={setCurrent}>
        <CSteps.Step title="Received" />
        <CSteps.Step title="Packing" />
        <CSteps.Step title="Dispatched" />
      </CSteps>
    </>
  );
}
```
