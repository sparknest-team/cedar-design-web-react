import { useState } from "react";
import type { SpaceInternalSize } from "@cedar-design/ui-react/space";

export default function SpaceSplit() {
  const [size, setSize] = useState<SpaceInternalSize>("md");
  return (
    <>
      <CRadioGroup
        value={size}
        onValueChange={(value) => setSize(value as SpaceInternalSize)}
        aria-label="间距"
      >
        {(["xs", "sm", "md", "lg", "xl"] as const).map((value) => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <br />
      <br />
      通过 divider 组件实现分割，并且通过 inset 和 spacing 调整分割线尺寸。
      <br />
      <br />
      <CSpace size={size} wrap split={<CDivider orientation="vertical" inset="md" spacing={0} />}>
        {Array.from({ length: 10 }, (_, index) => (
          <CButton key={index} status="primary">
            项目 {index + 1}
          </CButton>
        ))}
      </CSpace>
      <br />
      通过自定义分割内容实现分割。
      <br />
      <br />
      <CSpace size={size} wrap split={<div>/</div>}>
        {Array.from({ length: 10 }, (_, index) => (
          <CButton key={index} status="primary">
            项目 {index + 1}
          </CButton>
        ))}
      </CSpace>
    </>
  );
}
