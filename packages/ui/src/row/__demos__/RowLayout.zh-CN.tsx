import { useState, type CSSProperties } from "react";
import type { RowProps } from "@cedar-design/ui-react/row";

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

export default function RowLayout() {
  const [align, setAlign] = useState<NonNullable<RowProps["align"]>>("start");
  const [justify, setJustify] = useState<NonNullable<RowProps["justify"]>>("start");

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="align">
          <CRadioGroup
            aria-label="align"
            variant="enclosed"
            size="sm"
            value={align}
            options={[
              { label: "start", value: "start" },
              { label: "center", value: "center" },
              { label: "end", value: "end" },
              { label: "stretch", value: "stretch" },
            ]}
            onChange={(value) => setAlign(value as NonNullable<RowProps["align"]>)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="justify">
          <CRadioGroup
            aria-label="justify"
            variant="enclosed"
            size="sm"
            value={justify}
            options={[
              { label: "start", value: "start" },
              { label: "center", value: "center" },
              { label: "end", value: "end" },
              { label: "space-around", value: "space-around" },
              { label: "space-between", value: "space-between" },
            ]}
            onChange={(value) => setJustify(value as NonNullable<RowProps["justify"]>)}
          />
        </CFormItem>
      </CForm>
      <CRow gutter={12} align={align} justify={justify}>
        {[1, 2, 3].map((i) => (
          <CCol key={i} span={8}>
            <div style={cellStyle}>8</div>
          </CCol>
        ))}
      </CRow>
    </CSpace>
  );
}
