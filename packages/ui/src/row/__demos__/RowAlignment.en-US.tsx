import { useState, type CSSProperties } from "react";
import type { RowProps } from "@cedar-design/ui-react/row";

const justifies: readonly NonNullable<RowProps["justify"]>[] = [
  "start",
  "center",
  "end",
  "space-around",
  "space-between",
];
const aligns: readonly NonNullable<RowProps["align"]>[] = ["start", "center", "end", "stretch"];

const cellStyle: CSSProperties = {
  boxSizing: "border-box",
  padding: 12,
  minWidth: 0,
  borderRadius: 4,
  background: "var(--c-sys-color-action-primary)",
  color: "var(--c-color-white)",
  textAlign: "center",
  overflowWrap: "anywhere",
};

export default function RowAlignment() {
  const [justify, setJustify] = useState<NonNullable<RowProps["justify"]>>("space-between");
  const [align, setAlign] = useState<NonNullable<RowProps["align"]>>("center");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <CRadioGroup
        aria-label="Horizontal alignment"
        value={justify}
        onChange={(value) => {
          const found = justifies.find((item) => item === value);
          if (found) setJustify(found);
        }}
      >
        {justifies.map((value) => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CRadioGroup
        aria-label="Vertical alignment"
        value={align}
        onChange={(value) => {
          const found = aligns.find((item) => item === value);
          if (found) setAlign(found);
        }}
      >
        {aligns.map((value) => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CRow justify={justify} align={align}>
        {[1, 2, 3].map((i) => (
          <CCol key={i} span={6}>
            <div style={{ ...cellStyle, minHeight: `${36 + i * 24}px`, height: "100%" }}>
              {i}
            </div>
          </CCol>
        ))}
      </CRow>
    </div>
  );
}
