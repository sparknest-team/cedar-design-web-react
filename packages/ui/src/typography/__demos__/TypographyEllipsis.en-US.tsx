import { useState } from "react";

const description = "The accessibility review covers text resizing, keyboard navigation, and focus order across every form in the workspace.";

export default function TypographyEllipsis() {
  const [width, setWidth] = useState(180);
  const [clipped, setClipped] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace align="center" size={12}>
        <span>Text width {width}px</span>
        <CSlider
          min={120}
          max={480}
          value={width}
          ariaLabel="Text width"
          style={{ width: 220 }}
          onValueChange={next => { if (typeof next === "number") setWidth(next); }}
        />
      </CSpace>
      <div style={{ width, maxWidth: "100%" }}>
        <CTypography.Paragraph
          ellipsis={{ rows: 1, expandable: true }}
          renderExpandNode={({ expanded }) => expanded ? "Collapse" : "Expand"}
          onEllipsis={setClipped}
        >
          {description}
        </CTypography.Paragraph>
        <CTypography.Paragraph ellipsis={{ css: true, rows: 2, showTooltip: { type: "popover" } }}>
          {description}
        </CTypography.Paragraph>
      </div>
      <output aria-live="polite">{clipped ? "Text is truncated" : "Full text is visible"}</output>
    </CSpace>
  );
}
