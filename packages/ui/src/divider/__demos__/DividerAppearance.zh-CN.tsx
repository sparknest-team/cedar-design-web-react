import { useState } from "react";
export default function DividerAppearance() {
  const [vertical, setVertical] = useState(false);
  const [text, setText] = useState(false);
  const [invisible, setInvisible] = useState(false);
  const [hairline, setHairline] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <CCheckbox
          checked={vertical}
          onValueChange={(value) => setVertical(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          竖直分割线
        </CCheckbox>
        <CCheckbox
          checked={text}
          onValueChange={(value) => setText(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          显示文字
        </CCheckbox>
        <CCheckbox
          checked={invisible}
          onValueChange={(value) => setInvisible(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          透明
        </CCheckbox>
        <CCheckbox
          checked={hairline}
          onValueChange={(value) => setHairline(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          细线
        </CCheckbox>
      </div>
      <p role="status">
        方向： {vertical ? "vertical" : "horizontal"}，透明度：{" "}
        {invisible ? 0 : 1}
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: vertical ? "row" : "column",
          alignItems: vertical ? "center" : undefined,
          minHeight: 160,
        }}
      >
        <span>之前</span>
        <CDivider
          data-testid="live-divider"
          orientation={vertical ? "vertical" : "horizontal"}
          opacity={invisible ? 0 : 1}
          hairline={hairline}
          thickness={4}
          inset={[8, 16]}
          spacing={[12, 20]}
        >
          {text ? "分区" : null}
        </CDivider>
        <span>之后</span>
      </div>
    </section>
  );
}
