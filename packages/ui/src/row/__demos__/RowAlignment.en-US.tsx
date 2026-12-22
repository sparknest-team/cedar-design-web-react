import { useState } from "react";
import type { RowAlign, RowJustify } from "@cedar-design/ui-react/row";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function RowAlignment() {
  const [justify, setJustify] = useState<RowJustify>("start");
  const [align, setAlign] = useState<RowAlign>("start");
  return (
    <section>
      <CSpace wrap size={12} style={{ marginBlockEnd: 8 }}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Justification"
          value={justify}
          options={[
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "Space between", value: "space-between" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "space-between") setJustify(next);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Alignment"
          value={align}
          options={[
            { label: "Start", value: "start" },
            { label: "Center", value: "center" },
            { label: "End", value: "end" },
            { label: "Stretch", value: "stretch" },
          ]}
          onValueChange={next => {
            if (next === "start" || next === "center" || next === "end" || next === "stretch") setAlign(next);
          }}
        />
      </CSpace>
      <CRow gutter={0} justify={justify} align={align} role="group" aria-label="Row alignment preview"
        style={{ minHeight: 110, border: "1px solid currentColor" }}>
        <CCol span={6}><div style={tile}>Inbound</div></CCol>
        <CCol span={6}><div style={{ ...tile, minHeight: 60 }}>Outbound</div></CCol>
      </CRow>
    </section>
  );
}
