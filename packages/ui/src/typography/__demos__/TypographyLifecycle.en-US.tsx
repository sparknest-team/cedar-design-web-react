import { useState } from "react";

export default function TypographyLifecycle() {
  const [shown, setShown] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [copies, setCopies] = useState(0);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CButton size="sm" onClick={() => setShown(value => !value)}>
          {shown ? "Hide text" : "Show text"}
        </CButton>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
          Disable operations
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
            This paragraph stays truncated when editing and copying are disabled.
          </CTypography.Paragraph>
        </div>
      )}
      <output aria-live="polite">{`Successful copies: ${copies}`}</output>
    </CSpace>
  );
}
