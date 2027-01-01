import { useState } from "react";
import type { SpaceProps } from "@cedar-design/ui-react/space";

export default function SpaceDemo() {
  const [wrap, setWrap] = useState(true);
  const [direction, setDirection] = useState<NonNullable<SpaceProps["direction"]>>("row");
  const [items, setItems] = useState(["A", "B", "C"]);
  return (
    <>
      <CSpace wrap size={8}>
        <CButton data-space-toggle-wrap onClick={() => setWrap(!wrap)}>
          换行
        </CButton>
        <CButton
          data-space-toggle-direction
          onClick={() => setDirection(direction === "row" ? "column" : "row")}
        >
          方向
        </CButton>
        <CButton data-space-reorder onClick={() => setItems([...items].reverse())}>
          重排
        </CButton>
      </CSpace>
      <p>输入草稿后切换布局或重排，文字仍跟随对应项。</p>
      <div style={{ maxWidth: "100%", overflow: "auto" }}>
        <CSpace
          data-space-split-demo
          size={12}
          wrap={wrap}
          direction={direction}
          style={{ width: 260, maxWidth: "100%" }}
          split={<span aria-hidden="true">/</span>}
        >
          {items.map((item) => (
            <label
              key={item}
              className="space-split-field"
              style={{ display: "inline-flex", flexDirection: "column", gap: 4, width: 110 }}
            >
              <span>项目 {item}</span>
              <CInput editMode="direct" aria-label={"草稿 " + item} placeholder="草稿" />
            </label>
          ))}
        </CSpace>
      </div>
      <p>分隔符跟随前项，允许位于行尾。</p>
    </>
  );
}
