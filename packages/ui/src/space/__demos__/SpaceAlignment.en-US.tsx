import { useState } from "react";
import type { SpaceProps } from "@cedar-design/ui-react/space";

export default function SpaceAlignment() {
  const [direction, setDirection] = useState<NonNullable<SpaceProps["direction"]>>("row");
  const [align, setAlign] = useState<NonNullable<SpaceProps["align"]>>("center");
  return (
    <CSpace direction="column" align="stretch">
      <CSpace direction="column">
        <CRadioGroup aria-label="Direction" value={direction} onChange={value => setDirection(value as NonNullable<SpaceProps["direction"]>)}>
          <CRadio value="row">row</CRadio>
          <CRadio value="column">column</CRadio>
        </CRadioGroup>
        <CRadioGroup aria-label="Cross-axis alignment" value={align} onChange={value => setAlign(value as NonNullable<SpaceProps["align"]>)}>
          {(["flex-start", "flex-end", "center", "stretch", "baseline"] as const).map(value => (
            <CRadio key={value} value={value}>{value}</CRadio>
          ))}
        </CRadioGroup>
      </CSpace>
      <CSpace direction={direction} align={align} style={{ padding: 10, backgroundColor: "var(--c-sys-color-fill-subtle)" }}>
        <div>Space:</div>
        <CButton status="primary">Item2</CButton>
        <CCard title="Card">Card content</CCard>
      </CSpace>
    </CSpace>
  );
}
