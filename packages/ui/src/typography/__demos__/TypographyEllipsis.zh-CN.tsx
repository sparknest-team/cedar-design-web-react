import { useState } from "react";

const description = "无障碍评审覆盖工作区所有表单的文字缩放、键盘导航以及焦点顺序。评审结果会随发布说明一并更新。";

export default function TypographyEllipsis() {
  const [width, setWidth] = useState(180);
  const [clipped, setClipped] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace align="center" size={12}>
        <span>文字宽度 {width}px</span>
        <CSlider
          min={120}
          max={480}
          value={width}
          ariaLabel="文字宽度"
          style={{ width: 220 }}
          onValueChange={next => { if (typeof next === "number") setWidth(next); }}
        />
      </CSpace>
      <div style={{ width, maxWidth: "100%" }}>
        <CTypography.Paragraph
          ellipsis={{ rows: 1, expandable: true }}
          renderExpandNode={({ expanded }) => expanded ? "收起" : "展开"}
          onEllipsis={setClipped}
        >
          {description}
        </CTypography.Paragraph>
        <CTypography.Paragraph ellipsis={{ css: true, rows: 2, showTooltip: { type: "popover" } }}>
          {description}
        </CTypography.Paragraph>
      </div>
      <output aria-live="polite">{clipped ? "文字已截断" : "显示完整文字"}</output>
    </CSpace>
  );
}
