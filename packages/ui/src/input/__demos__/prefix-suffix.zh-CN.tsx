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
        renderClearIcon={({ buttonProps }) => (
          <button
            {...buttonProps}
            aria-label="清空"
            style={{
              border: 0,
              background: "transparent",
              color: "var(--color-text-2)",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            清空
          </button>
        )}
      />
    </CSpace>
  );
}
