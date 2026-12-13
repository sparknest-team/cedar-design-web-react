import { useState } from "react";
import type { SpaceAlign, SpaceDirection, SpaceJustify } from "@cedar-design/ui-react/space";

export default function SpaceLayout() {
  const [direction, setDirection] = useState<SpaceDirection>("row");
  const [align, setAlign] = useState<SpaceAlign>("flex-start");
  const [justify, setJustify] = useState<SpaceJustify>("flex-start");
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
            onValueChange={(value) => setDirection(value as SpaceDirection)}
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
            onValueChange={(value) => setAlign(value as SpaceAlign)}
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
            onValueChange={(value) => setJustify(value as SpaceJustify)}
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
