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
          Wrap
        </CButton>
        <CButton
          data-space-toggle-direction
          onClick={() => setDirection(direction === "row" ? "column" : "row")}
        >
          Direction
        </CButton>
        <CButton data-space-reorder onClick={() => setItems([...items].reverse())}>
          Reorder
        </CButton>
      </CSpace>
      <p>Drafts stay with their items.</p>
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
              <span>Item {item}</span>
              <CInput editMode="direct" aria-label={"Draft " + item} placeholder="Draft" />
            </label>
          ))}
        </CSpace>
      </div>
      <p>Separators stay with the preceding item.</p>
    </>
  );
}
