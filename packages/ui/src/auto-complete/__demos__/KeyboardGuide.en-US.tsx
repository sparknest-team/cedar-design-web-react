import { useId, useState } from "react";

const options = ["Vue", "React", "Angular"];

export default function KeyboardGuide() {
  const [value, setValue] = useState<string | null>("");
  const inputId = useId();
  const helpId = useId();
  return (
    <>
      <label htmlFor={inputId}>Frontend framework</label>
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        id={inputId}
        aria-describedby={helpId}
        style={{ width: "100%", maxWidth: "320px" }}
      />
      <p id={helpId}>
        Use the arrow keys to browse suggestions, Enter to select, and Escape to close.
      </p>
    </>
  );
}
