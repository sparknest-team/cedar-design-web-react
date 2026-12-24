# Shipment progress

When steps are rendered through a React portal, horizontal arrow keys follow the nearest DOM direction or the direction supplied by ConfigProvider. Changing direction updates keyboard navigation immediately. Arrow keys move focus. Enter or Space selects the focused step.

Pass `modelValue` for controlled state. Activation calls `onValueChange` with the proposal, then `onChange` with the next step, previous step, and native event.

```tsx
import { useState } from "react";
import { type StepsType } from "@cedar-design/ui-react/steps";

export default function ShipmentProgress() {
  const [current, setCurrent] = useState(2);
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
          onValueChange={value => setType(value as StepsType)}
        />
      </CFormItem>
      <CSteps type={type} aria-label="Shipment progress" modelValue={current} changeable onValueChange={setCurrent}>
        <CSteps.Step title="Received" />
        <CSteps.Step title="Packing" />
        <CSteps.Step title="Dispatched" />
      </CSteps>
    </>
  );
}
```
