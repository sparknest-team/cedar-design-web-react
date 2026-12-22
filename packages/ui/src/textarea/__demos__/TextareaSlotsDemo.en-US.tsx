import { useState } from "react";
export default function DemoTextareaSlotsDemo() {
  const [value, setValue] = useState("Clearable content");
  return (
    <CTextarea
      value={value}
      onValueChange={(next) => setValue(next ?? "")}
      clearable
      placeholder="Prefix, suffix and custom clear button"
      prefix={<> Description </>}
      suffix={<> Markdown </>}
      renderClearIcon={({ clear, buttonProps }) => (
        <CButton
          htmlType="button"
          aria-label="Clear text"
          onMouseDown={buttonProps.onMouseDown}
          onClick={clear}
        >
          ×
        </CButton>
      )}
    />
  );
}
