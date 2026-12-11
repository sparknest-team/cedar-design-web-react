import { useState } from "react";

export default function TypographyOperations() {
  const [text, setText] = useState("发布说明");
  const [copied, setCopied] = useState("");

  return (
    <CSpace direction="column" align="flex-start" size={8}>
      <CTypography.Title
        heading={4}
        aria-label="文档标题"
        editable
        editText={text}
        onEditTextChange={setText}
        copyable
        copyText={text}
        onCopy={setCopied}
      >
        {text}
      </CTypography.Title>
      <output aria-live="polite">{copied && `已复制： ${copied}`}</output>
    </CSpace>
  );
}
