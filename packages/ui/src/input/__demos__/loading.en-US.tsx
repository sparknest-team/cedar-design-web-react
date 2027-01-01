import { useState } from "react";
export default function DemoLoading() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState("Editable while loading");
  return (
    <CSpace direction="column" size={16} style={{ width: "100%" }}>
      <CForm layout="vertical">
        <CFormItem label="Loading">
          <CSwitch
            value={busy}
            onChange={(next) => setBusy(next === true)}
          />
        </CFormItem>
        <CFormItem label="Default">
          <CInput
            value={value}
            onChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="Editable while loading"
            loadingMode="default"
          />
        </CFormItem>
        <CFormItem label="Line">
          <CInput
            value={value}
            onChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="Editable while loading"
            loadingMode="line"
          />
        </CFormItem>
      </CForm>
      <p>Loading keeps the input editable.</p>
    </CSpace>
  );
}
