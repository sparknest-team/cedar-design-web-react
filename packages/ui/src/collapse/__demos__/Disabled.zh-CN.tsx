import { useState } from "react";

export default function Disabled() {
  const [disabled, setDisabled] = useState(false);
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CButton onClick={() => setDisabled(!disabled)}>
        {disabled ? "启用" : "禁用"}
      </CButton>
      <CCollapse defaultValue={[1]}>
        <CCollapse.Item
          title="北京今日头条科技有限公司"
          name={1}
          disabled={disabled}
        >
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
        <CCollapse.Item
          title="北京今日头条科技有限公司"
          name={2}
          disabled={disabled}
        >
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
