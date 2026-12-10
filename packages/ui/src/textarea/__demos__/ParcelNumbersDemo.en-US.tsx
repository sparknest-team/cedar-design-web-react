import { useState } from "react";
export default function DemoParcelNumbersDemo() {
  const [value, setValue] = useState("");
  return (
    <>
      <label htmlFor="feedback">Feedback</label>
      <CTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        aria-label="Feedback"
        rows={4}
        id="feedback"
        name="feedback"
        autoComplete="off"
        aria-describedby="feedback-help"
      />
      <p id="feedback-help">
        Do not enter passwords or other sensitive information.
      </p>
    </>
  );
}
