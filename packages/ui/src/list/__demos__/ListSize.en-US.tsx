import { useState } from "react";

export default function ListSize() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <div>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Row size"
        value={size}
        options={[
          { label: "Small", value: "sm" },
          { label: "Medium", value: "md" },
          { label: "Large", value: "lg" },
        ]}
        onValueChange={next => {
          if (next === "sm" || next === "md" || next === "lg") setSize(next);
        }}
      />
      <CList size={size}>
        <CListItem>Reception</CListItem>
        <CListItem>South gate</CListItem>
      </CList>
    </div>
  );
}
