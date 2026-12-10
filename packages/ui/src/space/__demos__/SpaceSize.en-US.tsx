import { useState } from "react";
import type { SpaceInternalSize } from "@cedar-design/ui-react/space";

export default function SpaceSize() {
  const [size, setSize] = useState<SpaceInternalSize>("md");
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <CRadioGroup
          value={size}
          onValueChange={(value) => setSize(value as SpaceInternalSize)}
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
