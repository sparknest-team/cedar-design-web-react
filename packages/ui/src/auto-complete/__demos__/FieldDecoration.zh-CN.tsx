import { useState } from "react";

const options = ["Cedar", "Maple"];
const variants = ["filled", "outline", "standard"] as const;

export default function FieldDecoration() {
  const [value, setValue] = useState<string | null>("");
  return (
    <CSpace direction="column" size="md">
      {variants.map((variant) => (
        <CAutoComplete
          key={variant}
          value={value}
          onValueChange={setValue}
          options={options}
          variant={variant}
          placeholder={variant}
          clearable
          aria-label={variant}
        />
      ))}
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        placeholder="语义状态"
        status="primary"
        enterKeyHint="search"
        aria-label="语义状态"
        prefix="@"
        suffix=".com"
      />
    </CSpace>
  );
}
