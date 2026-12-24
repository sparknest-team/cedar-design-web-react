import { useState } from "react";
import type { ComponentSize } from "@cedar-design/ui-react";

export default function SpaceSize() {
  const [size, setSize] = useState<ComponentSize>("md");
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <CRadioGroup
          variant="outline"
          value={size}
          onValueChange={(value) => setSize(value as ComponentSize)}
          aria-label="Gap"
        >
          {(["xs", "sm", "md", "lg", "xl"] as const).map((value) => (
            <CRadio key={value} value={value}>
              {value}
            </CRadio>
          ))}
        </CRadioGroup>
      </div>
      <CSpace size={size}>
        <CButton status="primary">Item1</CButton>
        <CButton status="primary">Item2</CButton>
        <CButton status="primary">Item3</CButton>
      </CSpace>
    </div>
  );
}
