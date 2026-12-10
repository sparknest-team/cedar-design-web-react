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
          Vertical divider
        </CCheckbox>
        <CCheckbox
          checked={text}
          onValueChange={(value) => setText(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Divider text
        </CCheckbox>
        <CCheckbox
          checked={invisible}
          onValueChange={(value) => setInvisible(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Zero opacity
        </CCheckbox>
        <CCheckbox
          checked={hairline}
          onValueChange={(value) => setHairline(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Hairline divider
        </CCheckbox>
      </div>
      <p role="status">
        Orientation: {vertical ? "vertical" : "horizontal"}; opacity:{" "}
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
        <span>Before</span>
        <CDivider
          data-testid="live-divider"
          orientation={vertical ? "vertical" : "horizontal"}
          opacity={invisible ? 0 : 1}
          hairline={hairline}
          thickness={4}
          inset={[8, 16]}
          spacing={[12, 20]}
        >
          {text ? "Section" : null}
        </CDivider>
        <span>After</span>
      </div>
    </section>
  );
}
