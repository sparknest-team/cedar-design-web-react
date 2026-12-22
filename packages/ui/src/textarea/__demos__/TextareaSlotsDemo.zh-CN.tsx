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
      renderClearIcon={({ clear, buttonProps }) => (
        <CButton
          htmlType="button"
          aria-label="清空文本"
          onMouseDown={buttonProps.onMouseDown}
          onClick={clear}
        >
          ×
        </CButton>
      )}
    />
  );
}
