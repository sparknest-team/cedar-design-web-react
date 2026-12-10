import { useState } from "react";
export default function DemoGroupState() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [domain, setDomain] = useState("example");
  const [first, setFirst] = useState("Inherited state");
  const [password, setPassword] = useState("CedarMaple");
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace>
        <CButton
          variant="outline"
          onClick={() => setDisabled((current) => !current)}
        >
          {disabled ? "Enable combinations" : "Disable group"}
        </CButton>
        <CButton
          variant="outline"
          onClick={() => setReadonly((current) => !current)}
        >
          {readonly ? "Allow editing" : "Read-only group"}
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
          placeholder="Domain"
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
          placeholder="Inherit group state"
          clearable
        />
        <CInput
          defaultValue="Edit independently"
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
        <CInputGroupLabel>Password</CInputGroupLabel>
        <CInputPassword
          value={password}
          onValueChange={(next) => setPassword(next ?? "")}
          placeholder="Password visibility toggle inherits the disabled state."
          clearable
        />
      </CInputGroup>
    </CSpace>
  );
}
