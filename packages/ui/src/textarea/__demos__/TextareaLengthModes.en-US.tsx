import { useState } from "react";
export default function DemoTextareaLengthModes() {
  const [limited, setLimited] = useState("");
  const [errorOnly, setErrorOnly] = useState(
    "Keep characters beyond the limit.",
  );
  return (
    <CSpace direction="column" size="lg" block>
      <p>
        Length measured in UTF-16 code units. Try entering 123456789😀Z, Keep
        default truncation 123456789, Keep together emoji.
      </p>
      <CTextarea
        value={limited}
        onValueChange={(next) => setLimited(next ?? "")}
        placeholder="exceeds 10 characters are truncated"
        maxLength={10}
        clearable
        showWordLimit
      />
      <CTextarea
        value={errorOnly}
        onValueChange={(next) => setErrorOnly(next ?? "")}
        placeholder="exceeds 10 characters: retain input and show an error"
        maxLength={{ length: 10, errorOnly: true }}
        clearable
        showWordLimit
      />
    </CSpace>
  );
}
