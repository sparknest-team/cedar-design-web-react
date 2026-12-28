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

export default function GridResponsive() {
  return (
    <div>
      <p>xs：1 列 · sm：2 列 · md：4 列</p>
      <CGrid
        cols={{ xs: 1, sm: 2, md: 4 }}
        colGap={{ xs: 8, md: 16 }}
        rowGap={{ xs: 8, md: 16 }}
      >
        <CGridItem span={{ xs: 1, md: 2 }} style={cellStyle}>
          响应式跨列
        </CGridItem>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <CGridItem key={i} style={softCellStyle}>
            {i}
          </CGridItem>
        ))}
      </CGrid>
    </div>
  );
}
