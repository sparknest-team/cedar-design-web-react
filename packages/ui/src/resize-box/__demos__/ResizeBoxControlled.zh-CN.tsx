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
        <CTypography.Paragraph>我们正在构建内容发现与创作的未来。</CTypography.Paragraph>
        <CDivider />
        <CTypography.Paragraph>
          字节跳动的内容平台通过人工智能技术帮助人们发现内容。我们跨越语言、文化和地域，为人们带来资讯、娱乐与灵感。
        </CTypography.Paragraph>
        <CDivider>字节跳动</CDivider>
        <CTypography.Paragraph>张一鸣是字节跳动的创始人。</CTypography.Paragraph>
      </CResizeBox>
    </div>
  );
}
