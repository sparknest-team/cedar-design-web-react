import { useState } from "react";

export default function FormatPastedCode() {
  const [value, setValue] = useState<string | null>("");
  const [allowPaste, setAllowPaste] = useState(true);
  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>在任意一格粘贴 ab-12-cd。</p>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={allowPaste} onValueChange={(next) => setAllowPaste(next === true)}>
          允许粘贴
        </CCheckbox>
        <CButton size="sm" variant="outline" onClick={() => setValue("")}>
          清空示例
        </CButton>
      </CSpace>
      <CVerificationCode
        aria-label="字母数字验证码"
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
