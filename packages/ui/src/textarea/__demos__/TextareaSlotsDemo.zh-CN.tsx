import { useState } from "react";
export default function DemoTextareaSlotsDemo() {
  const [value, setValue] = useState("可清空内容");
  return (
    <CTextarea
      value={value}
      onValueChange={(next) => setValue(next ?? "")}
      clearable
      placeholder="带前后缀和自定义清除按钮"
      prefix={<> 说明 </>}
      suffix={<> Markdown </>}
      renderClearIcon={({ buttonProps }) => (
        <button {...buttonProps} aria-label="清空文本">
          ×
        </button>
      )}
    />
  );
}
