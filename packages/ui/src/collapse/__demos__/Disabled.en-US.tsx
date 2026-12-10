import { useState } from "react";

export default function Disabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CButton onClick={() => setDisabled(!disabled)}>
        {disabled ? "Enable" : "Disable"}
      </CButton>
      <CCollapse defaultValue={[1]}>
        <CCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name={1}
          disabled={disabled}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
        <CCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name={2}
          disabled={disabled}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
