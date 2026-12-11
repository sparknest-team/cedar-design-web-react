import { useState } from "react";

export default function FormatPastedCode() {
  const [value, setValue] = useState<string | null>("");
  const [allowPaste, setAllowPaste] = useState(true);
  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>Paste ab-12-cd into any cell.</p>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={allowPaste} onValueChange={(next) => setAllowPaste(next === true)}>
          Allow paste
        </CCheckbox>
        <CButton size="sm" variant="outline" onClick={() => setValue("")}>
          Clear example
        </CButton>
      </CSpace>
      <CVerificationCode
        aria-label="Alphanumeric code"
        type="alphanumeric"
        size="sm"
        length={6}
        gutter={4}
        value={value}
        onValueChange={setValue}
        allowPaste={allowPaste}
        pasteTransform={(text) => text.replace(/[-\s]/g, "").toUpperCase()}
        formatter={(character) => character.toUpperCase()}
        separator={(index) => (index === 2 ? <span aria-hidden="true">−</span> : null)}
      />
      <output>{value}</output>
    </CSpace>
  );
}
