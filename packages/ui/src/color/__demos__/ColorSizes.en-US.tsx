import { useState } from "react";

export default function ColorSizes() {
  const [value, setValue] = useState("#165DFF");
  const update = (next: string | null | undefined) => {
    if (typeof next === "string") setValue(next);
  };

  return (
    <CSpace>
      <CColor aria-label="Extra-small color field" value={value} onValueChange={update} size="xs" />
      <CColor aria-label="Small color field" value={value} onValueChange={update} size="sm" />
      <CColor aria-label="Medium color field" value={value} onValueChange={update} size="md" showText />
      <CColor aria-label="Large color field" value={value} onValueChange={update} size="lg" showText />
    </CSpace>
  );
}
