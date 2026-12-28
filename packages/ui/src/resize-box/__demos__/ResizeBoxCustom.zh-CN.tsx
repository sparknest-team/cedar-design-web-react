export default function ResizeBoxCustom() {
  return (
    <>
      <style>{`.custom-resize-grip {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: var(--c-sys-color-surface-default);
}

.custom-resize-grip::before,
.custom-resize-grip::after {
  width: 6px;
  height: 6px;
  border: 1px solid var(--c-brand-6);
  content: '';
}

.custom-resize-grip-line {
  flex: 1;
  background-color: var(--c-brand-6);
}

.custom-resize-grip-vertical {
  flex-direction: column;
}

.custom-resize-grip-vertical .custom-resize-grip-line {
  width: 1px;
  height: 100%;
}

.custom-resize-grip-horizontal .custom-resize-grip-line {
  height: 1px;
}`}</style>
      <CResizeBox
        directions={["right", "bottom"]}
        style={{ width: 500, height: 200, minWidth: 100, maxWidth: "100%", textAlign: "center" }}
        resizeTrigger={(edge) => (
          <div
            className={`custom-resize-grip custom-resize-grip-${edge === "right" ? "vertical" : "horizontal"}`}
          >
            <div className="custom-resize-grip-line" />
          </div>
        )}
      >
        <CTypography.Paragraph>我们正在构建内容发现与创作的未来。</CTypography.Paragraph>
        <CDivider />
        <CTypography.Paragraph>
          字节跳动的内容平台通过人工智能技术帮助人们发现内容。我们跨越语言、文化和地域，为人们带来资讯、娱乐与灵感。
        </CTypography.Paragraph>
        <CDivider>字节跳动</CDivider>
        <CTypography.Paragraph>张一鸣是字节跳动的创始人。</CTypography.Paragraph>
      </CResizeBox>
    </>
  );
}
