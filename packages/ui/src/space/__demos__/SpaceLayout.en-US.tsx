import { useState } from "react";
import type { SpaceProps } from "@cedar-design/ui-react/space";

export default function SpaceLayout() {
  const [direction, setDirection] = useState<NonNullable<SpaceProps["direction"]>>("row");
  const [align, setAlign] = useState<NonNullable<SpaceProps["align"]>>("flex-start");
  const [justify, setJustify] = useState<NonNullable<SpaceProps["justify"]>>("flex-start");
  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="direction">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="direction"
            value={direction}
            options={["row", "column"].map((value) => ({ label: value, value }))}
            onChange={(value) => setDirection(value as NonNullable<SpaceProps["direction"]>)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="align">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="align"
            value={align}
            options={["flex-start", "flex-end", "center", "baseline", "stretch"].map((value) => ({
              label: value,
              value,
            }))}
            onChange={(value) => setAlign(value as NonNullable<SpaceProps["align"]>)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="justify">
          <CSelect
            clearable={false}
            aria-label="justify"
            value={justify}
            options={[
              "flex-start",
              "flex-end",
              "center",
              "space-around",
              "space-between",
              "space-evenly",
            ].map((value) => ({ label: value, value }))}
            onChange={(value) => setJustify(value as NonNullable<SpaceProps["justify"]>)}
          />
        </CFormItem>
      </CForm>
      <CSpace direction={direction} align={align} justify={justify}>
        <div>Space:</div>
        <CButton status="primary">Item1</CButton>
        <CButton status="primary">Item2</CButton>
      </CSpace>
    </CSpace>
  );
}
