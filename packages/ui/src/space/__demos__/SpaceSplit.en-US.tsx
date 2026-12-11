import { useState } from "react";
import type { SpaceInternalSize } from "@cedar-design/ui-react/space";

export default function SpaceSplit() {
  const [size, setSize] = useState<SpaceInternalSize>("md");
  return (
    <>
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
      <br />
      <br />
      Use a vertical divider. Set inset and spacing to adjust its size.
      <br />
      <br />
      <CSpace size={size} wrap split={<CDivider orientation="vertical" inset="md" spacing={0} />}>
        {Array.from({ length: 10 }, (_, index) => (
          <CButton key={index} status="primary">
            Item{index + 1}
          </CButton>
        ))}
      </CSpace>
      <br />
      Use custom content for a separator.
      <br />
      <br />
      <CSpace size={size} wrap split={<div>/</div>}>
        {Array.from({ length: 10 }, (_, index) => (
          <CButton key={index} status="primary">
            Item{index + 1}
          </CButton>
        ))}
      </CSpace>
    </>
  );
}
