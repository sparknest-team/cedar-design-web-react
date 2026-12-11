import { useState } from "react";

export default function TypographyLifecycle() {
  const [shown, setShown] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [copies, setCopies] = useState(0);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CButton size="sm" onClick={() => setShown(value => !value)}>
          {shown ? "隐藏文字" : "显示文字"}
        </CButton>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
          禁用操作
        </CCheckbox>
      </CSpace>
      {shown && (
        <div style={{ maxWidth: 200 }}>
          <CTypography.Paragraph
            ellipsis={{ css: true, rows: 1 }}
            editable
            copyable
            disabled={disabled}
            copyDelay={800}
            onCopy={() => setCopies(value => value + 1)}
          >
            禁用编辑与复制后，这段文字仍然按单行截断。
          </CTypography.Paragraph>
        </div>
      )}
      <output aria-live="polite">{`复制成功次数： ${copies}`}</output>
    </CSpace>
  );
}
