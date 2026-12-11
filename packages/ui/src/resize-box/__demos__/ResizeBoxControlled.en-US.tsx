import { useState } from "react";

export default function ResizeBoxControlled() {
  const [width, setWidth] = useState(500);
  const [height, setHeight] = useState(200);
  return (
    <div>
      <CResizeBox
        directions={["right", "bottom"]}
        width={width}
        height={height}
        style={{ minWidth: 100, maxWidth: "100%", textAlign: "center" }}
        onWidthChange={setWidth}
        onHeightChange={setHeight}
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
    </div>
  );
}
