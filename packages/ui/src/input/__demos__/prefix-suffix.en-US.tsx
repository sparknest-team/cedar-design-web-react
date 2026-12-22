import { useState } from "react";
export default function DemoPrefixSuffix() {
  const [clearableValue, setClearableValue] = useState("Cedar");
  return (
    <CSpace direction="column">
      <CInput
        style={{ width: "320px" }}
        placeholder="Enter a value"
        prefix={<> +86 </>}
      />
      <CInput
        style={{ width: "320px" }}
        placeholder="Enter a value"
        suffix={<> RMB </>}
      />
      <CInput
        value={clearableValue}
        onValueChange={(next) => setClearableValue(next ?? "")}
        style={{ width: "320px" }}
        clearable
        placeholder="Custom clear icon"
        renderClearIcon={({ buttonProps: { type, ...clearProps } }) => (
          <CButton
            {...clearProps}
            htmlType={type}
            size="xs"
            variant="text"
            aria-label="Clear"
          >
            Clear
          </CButton>
        )}
      />
    </CSpace>
  );
}
