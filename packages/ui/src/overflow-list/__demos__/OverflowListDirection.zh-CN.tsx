import { useMemo, useState } from "react";

export default function OverflowListDirection() {
  const [width, setWidth] = useState(500);
  const [number, setNumber] = useState(10);
  const tags = useMemo(() => Array.from({ length: number }, (_, idx) => idx + 1), [number]);

  return (
    <>
      <CForm autoLabelWidth>
        <CFormItem label="标签数量">
          <CInputNumber
            value={number}
            min={0}
            max={20}
            style={{ width: 200 }}
            onValueChange={(next) => setNumber(typeof next === "number" ? next : 0)}
          />
        </CFormItem>
        <CFormItem label="列表宽度">
          <CSlider
            value={width}
            min={0}
            max={800}
            onValueChange={(next) => {
              if (typeof next === "number") setWidth(next);
            }}
          />
        </CFormItem>
      </CForm>
      <div style={{ width, marginTop: 20 }}>
        <COverflowList from="start">
          <div>DIV 元素</div>
          {tags.map((item) => (
            <CTag key={item}>标签 {item}</CTag>
          ))}
        </COverflowList>
      </div>
    </>
  );
}
