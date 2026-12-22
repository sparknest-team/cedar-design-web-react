import { useState } from "react";

export default function ListSize() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <div>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="行尺寸"
        value={size}
        options={[
          { label: "小", value: "sm" },
          { label: "中", value: "md" },
          { label: "大", value: "lg" },
        ]}
        onValueChange={next => {
          if (next === "sm" || next === "md" || next === "lg") setSize(next);
        }}
      />
      <CList size={size}>
        <CListItem>前台</CListItem>
        <CListItem>南门</CListItem>
      </CList>
    </div>
  );
}
