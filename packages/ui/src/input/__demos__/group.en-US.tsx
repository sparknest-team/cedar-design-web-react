import { useState } from "react";
export default function DemoGroup() {
  const [variant, setVariant] = useState<"filled" | "outline" | "standard">(
    "filled",
  );
  return (
    <CSpace direction="column">
      <CRadioGroup
        value={variant}
        onValueChange={(next) => {
          if (next === "filled" || next === "outline" || next === "standard")
            setVariant(next);
        }}
      >
        <CRadio value="filled">filled</CRadio>
        <CRadio value="outline">outline</CRadio>
        <CRadio value="standard">standard</CRadio>
      </CRadioGroup>
      <CInputGroup variant={variant}>
        <CInput style={{ width: "160px" }} placeholder="first" />
        <CInput style={{ width: "320px" }} placeholder="second" />
      </CInputGroup>
      <CInputGroup variant={variant}>
        <CSelect
          options={["Option1", "Option2", "Option3"]}
          style={{ width: "160px" }}
          placeholder="first"
        />
        <CInput style={{ width: "320px" }} placeholder="second" />
      </CInputGroup>
      <CInputGroup variant={variant}>
        <CSelect
          options={["Option1", "Option2", "Option3"]}
          style={{ width: "160px" }}
          placeholder="first"
        />
        <CAutoComplete style={{ width: "320px" }} placeholder="second" />
      </CInputGroup>
      <CInputGroup variant={variant}>
        <CInputGroupLabel>text</CInputGroupLabel>
        <CInput style={{ width: "320px" }} placeholder="second" />
        <CButton status="primary">label</CButton>
      </CInputGroup>
    </CSpace>
  );
}
