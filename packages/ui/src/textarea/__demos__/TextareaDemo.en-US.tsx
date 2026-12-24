import { useState } from "react";
export default function DemoTextareaDemo() {
  const [value, setValue] = useState("");
  const [trimmed, setTrimmed] = useState("");
  return (
    <CSpace direction="column">
      <CTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        clearable
        placeholder="Enter multiline text"
        aria-label="Controlled text"
      />
      <p role="status">Current value: {value || " (Empty)"}</p>
      <CTextarea
        defaultValue="This is uncontrolled initial text."
        aria-label="Uncontrolled text"
      />
      <CTextarea
        modelModifiers={{ trim: true }}
        value={trimmed}
        onValueChange={(next) => setTrimmed(next ?? "")}
        placeholder="Type leading and trailing spaces to inspect the model."
        aria-label="Trim leading and trailing whitespace"
      />
      <p role="status">Trimmed value: {JSON.stringify(trimmed)}</p>
    </CSpace>
  );
}
