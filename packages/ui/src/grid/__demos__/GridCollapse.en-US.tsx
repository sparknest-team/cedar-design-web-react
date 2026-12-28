import { useState, type CSSProperties } from "react";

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

export default function GridCollapse() {
  const [collapsed, setCollapsed] = useState(true);
  const [rows, setRows] = useState(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <CSwitch
          value={collapsed}
          onValueChange={(value) => setCollapsed(Boolean(value))}
          aria-label="Collapsed"
        />
        <span>Collapsed</span>
        <CRadioGroup
          aria-label="Collapsed rows"
          value={rows}
          onValueChange={(value) => {
            if (value === 1 || value === 2) setRows(value);
          }}
        >
          <CRadio value={1}>1 row</CRadio>
          <CRadio value={2}>2 rows</CRadio>
        </CRadioGroup>
      </div>
      <CGrid cols={4} colGap={12} rowGap={12} collapsed={collapsed} collapsedRows={rows}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <CGridItem key={i} style={cellStyle}>
            {i}
          </CGridItem>
        ))}
        <CGridItem suffix>
          {({ overflow }) => (
            <CButton block variant="outline" onClick={() => setCollapsed((prev) => !prev)}>
              {overflow ? "More" : "Less"}
            </CButton>
          )}
        </CGridItem>
      </CGrid>
    </div>
  );
}
