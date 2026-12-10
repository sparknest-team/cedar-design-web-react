import { useState } from "react";
export default function DemoGroupState() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [domain, setDomain] = useState("example");
  const [first, setFirst] = useState("继承状态");
  const [password, setPassword] = useState("CedarMaple");
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace>
        <CButton
          variant="outline"
          onClick={() => setDisabled((current) => !current)}
        >
          {disabled ? "启用组合" : "禁用组合"}
        </CButton>
        <CButton
          variant="outline"
          onClick={() => setReadonly((current) => !current)}
        >
          {readonly ? "允许编辑" : "组合只读"}
        </CButton>
      </CSpace>
      <CInputGroup
        variant="outline"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <CInputGroupLabel>https://</CInputGroupLabel>
        <CInput
          value={domain}
          onValueChange={(next) => setDomain(next ?? "")}
          placeholder="输入域名"
          clearable
        />
        <CInputGroupLabel>.com</CInputGroupLabel>
      </CInputGroup>
      <CInputGroup
        variant="filled"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <CInput
          value={first}
          onValueChange={(next) => setFirst(next ?? "")}
          placeholder="继承组合状态"
          clearable
        />
        <CInput
          defaultValue="可独立编辑"
          disabled={false}
          readOnly={false}
          clearable
        />
      </CInputGroup>
      <CInputGroup
        size="lg"
        variant="outline"
        disabled={disabled}
        readOnly={readonly}
        hint={false}
      >
        <CInputGroupLabel>密码</CInputGroupLabel>
        <CInputPassword
          value={password}
          onValueChange={(next) => setPassword(next ?? "")}
          placeholder="密码切换继承禁用状态"
          clearable
        />
      </CInputGroup>
    </CSpace>
  );
}
