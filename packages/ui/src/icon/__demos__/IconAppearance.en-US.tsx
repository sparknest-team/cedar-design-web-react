import { useState } from "react";

export default function IconAppearance() {
  const [size, setSize] = useState(" 24 ");
  const [color, setColor] = useState("#2379a8");

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>Icon size</span>
        <CRadioGroup
          variant="button"
          size="sm"
          aria-label="Icon size"
          value={size}
          options={[
            { label: "24px", value: " 24 " },
            { label: "32px", value: "32" },
            { label: "1.5rem", value: "1.5rem" },
          ]}
          onValueChange={next => { if (typeof next === "string") setSize(next); }}
        />
        <span>Icon color</span>
        <CColor
          size="sm"
          aria-label="Icon color"
          value={color}
          showText
          onValueChange={next => { if (next) setColor(next); }}
        />
      </CSpace>
      <p style={{ margin: 0 }}>
        <CIcon role="img" aria-label="Favorite marker" size={size} color={color}><CIconStar /></CIcon>
      </p>
    </CSpace>
  );
}
