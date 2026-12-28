import type { CSSProperties } from "react";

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

const softCellStyle: CSSProperties = {
  ...cellStyle,
  opacity: 0.7,
};

export default function GridBasic() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <CGrid cols={4} colGap={12} rowGap={12}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <CGridItem key={i} style={cellStyle}>
            {i}
          </CGridItem>
        ))}
      </CGrid>
      <CGrid cols={4} colGap={12} rowGap={12}>
        <CGridItem span={2} style={cellStyle}>
          span 2
        </CGridItem>
        <CGridItem offset={1} style={softCellStyle}>
          offset 1
        </CGridItem>
        <CGridItem span={4} style={cellStyle}>
          span 4
        </CGridItem>
      </CGrid>
    </div>
  );
}
