import { useState } from "react";

export default function ColorSizes() {
  const [value, setValue] = useState("#165DFF");
  const update = (next: string | null | undefined) => {
    if (typeof next === "string") setValue(next);
  };

  return (
    <CSpace>
      <CColor aria-label="超小尺寸颜色字段" value={value} onValueChange={update} size="xs" />
      <CColor aria-label="小尺寸颜色字段" value={value} onValueChange={update} size="sm" />
      <CColor aria-label="中等尺寸颜色字段" value={value} onValueChange={update} size="md" showText />
      <CColor aria-label="大尺寸颜色字段" value={value} onValueChange={update} size="lg" showText />
    </CSpace>
  );
}
