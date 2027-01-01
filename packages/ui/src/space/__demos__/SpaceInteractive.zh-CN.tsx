import { useState } from "react";
import type { SpaceProps } from "@cedar-design/ui-react/space";

export default function SpaceInteractive() {
  const [direction, setDirection] = useState<NonNullable<SpaceProps["direction"]>>("row");
  const [gap, setGap] = useState(8);
  const [wrap, setWrap] = useState(false);
  const [count, setCount] = useState(3);
  return (
    <div>
      <CSpace wrap size={8}>
        <CButton onClick={() => setDirection(direction === "row" ? "column" : "row")}>
          切换方向
        </CButton>
        <CButton onClick={() => setGap(gap === 8 ? 24 : 8)}>切换间距</CButton>
        <CButton onClick={() => setWrap(!wrap)}>切换换行</CButton>
        <CButton disabled={count >= 6} onClick={() => setCount(count + 1)}>
          添加一项
        </CButton>
        <CButton disabled={count <= 1} onClick={() => setCount(count - 1)}>
          删除一项
        </CButton>
      </CSpace>
      <p aria-live="polite">
        {direction} / 列距 {gap} / 换行 {String(wrap)} / 项数 {count}
      </p>
      <div style={{ maxWidth: "100%", overflow: "auto" }}>
        <CSpace
          data-demo-layout
          direction={direction}
          size={[8, gap]}
          wrap={wrap}
          style={{ width: 260, maxWidth: "100%" }}
        >
          {Array.from({ length: count }, (_, index) => (
            <div
              key={index}
              style={{
                width: 72,
                padding: 8,
                boxSizing: "border-box",
                border: "1px solid currentColor",
              }}
            >
              项目 {index + 1}
            </div>
          ))}
        </CSpace>
      </div>
    </div>
  );
}
