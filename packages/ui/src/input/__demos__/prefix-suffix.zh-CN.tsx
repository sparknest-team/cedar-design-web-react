import { useState } from "react";
export default function DemoPrefixSuffix() {
  const [clearableValue, setClearableValue] = useState("Cedar");
  return (
    <CSpace direction="column">
      <CInput
        style={{ width: "320px" }}
        placeholder="请输入"
        prefix={<> +86 </>}
      />
      <CInput
        style={{ width: "320px" }}
        placeholder="请输入"
        suffix={<> RMB </>}
      />
      <CInput
        value={clearableValue}
        onValueChange={(next) => setClearableValue(next ?? "")}
        style={{ width: "320px" }}
        clearable
        placeholder="自定义清除图标"
        renderClearIcon={({ buttonProps: { type, ...clearProps } }) => (
          <CButton
            {...clearProps}
            htmlType={type}
            size="xs"
            variant="text"
            aria-label="清空"
          >
            清空
          </CButton>
        )}
      />
    </CSpace>
  );
}
