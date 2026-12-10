import { useState } from "react";

export default function TypographyOperations() {
  const [text, setText] = useState("Release notes");
  const [copied, setCopied] = useState("");

  return (
    <CSpace direction="column" align="flex-start" size={8}>
      <CTypography.Title
        heading={4}
        aria-label="Document title"
        editable
        editText={text}
        onEditTextChange={setText}
        copyable
        copyText={text}
        onCopy={setCopied}
      >
        {text}
      </CTypography.Title>
      <output aria-live="polite">{copied && `Copied: ${copied}`}</output>
    </CSpace>
  );
}
