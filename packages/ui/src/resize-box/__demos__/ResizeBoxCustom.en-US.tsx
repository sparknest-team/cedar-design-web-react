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
        <CTypography.Paragraph>
          We are building the future of content discovery and creation.
        </CTypography.Paragraph>
        <CDivider />
        <CTypography.Paragraph>
          ByteDance's content platforms enable people to enjoy content powered by AI technology. We inform,
          entertain, and inspire people across language, culture and geography.
        </CTypography.Paragraph>
        <CDivider>ByteDance</CDivider>
        <CTypography.Paragraph>Yiming Zhang is the founder and CEO of ByteDance.</CTypography.Paragraph>
      </CResizeBox>
    </>
  );
}
