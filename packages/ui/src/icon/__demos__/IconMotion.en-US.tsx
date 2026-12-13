import type { CSSProperties } from "react";

const itemStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

export default function IconMotion() {
  return (
    <CSpace wrap align="center" size={32}>
      <div style={itemStyle}>
        <CIcon size={32} rotate={90}>
          <CIconArrowRight />
        </CIcon>
        <span>rotate="90"</span>
      </div>
      <div style={itemStyle}>
        <CIcon size={32} spin>
          <CIconRefresh />
        </CIcon>
        <span>spin</span>
      </div>
      <div style={itemStyle}>
        <CIconRefresh size={32} rotate={45} spin />
        <span>Standalone SVG: rotate + spin</span>
      </div>
    </CSpace>
  );
}
