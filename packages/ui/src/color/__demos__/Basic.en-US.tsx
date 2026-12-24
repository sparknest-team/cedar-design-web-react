import { useState } from "react";

export default function Basic() {
  const [value, setValue] = useState("#00BEBE");
  return (
    <CColor
      aria-label="Choose color"
      value={value}
      onValueChange={(next) => setValue(typeof next === "string" ? next : "#00BEBE")}
      showText
    />
  );
}
