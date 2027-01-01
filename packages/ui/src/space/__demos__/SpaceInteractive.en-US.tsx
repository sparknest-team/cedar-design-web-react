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
          Toggle direction
        </CButton>
        <CButton onClick={() => setGap(gap === 8 ? 24 : 8)}>Toggle gap</CButton>
        <CButton onClick={() => setWrap(!wrap)}>Toggle wrap</CButton>
        <CButton disabled={count >= 6} onClick={() => setCount(count + 1)}>
          Add item
        </CButton>
        <CButton disabled={count <= 1} onClick={() => setCount(count - 1)}>
          Remove item
        </CButton>
      </CSpace>
      <p aria-live="polite">
        {direction} / gap {gap} / wrap {String(wrap)} / items {count}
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
              Item {index + 1}
            </div>
          ))}
        </CSpace>
      </div>
    </div>
  );
}
