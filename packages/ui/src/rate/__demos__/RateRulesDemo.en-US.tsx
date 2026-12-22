import { useState } from "react";

export default function RatingRules() {
  const [score, setScore] = useState<number | null>(6);
  const [preview, setPreview] = useState<number | null>(null);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return <section>
    <h3>Ten-point rating</h3>
    <CSpace wrap size={12}>
      <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>Read only</CCheckbox>
      <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>Disabled</CCheckbox>
    </CSpace>
    <p>Use the arrow keys for half-point steps. Click the current score again to clear it.</p>
    <CRate aria-label="Ten-point rating" count={10} clearable allowHalf emptyValue={null}
      value={score} onValueChange={setScore} onHoverChange={setPreview} readOnly={readOnly} disabled={disabled} />
    <p>Selected score: {score ?? "Unrated"}</p>
    <p>Hover preview: {preview || "None"}</p>
  </section>;
}
