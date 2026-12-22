import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
  { value: "guangzhou", label: "Guangzhou" },
];
export default function LoadingIndicator() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<DemoSelectValue>("beijing");
  const [selected, setSelected] = useState<DemoSelectValue>(["beijing"]);
  return (
    <CSpace direction="column" size={16} style={{ width: "100%" }}>
      <CForm layout="vertical">
        <CFormItem label="Loading">
          <CSwitch
            value={busy}
            onValueChange={(next) => setBusy(next === true)}
          />
        </CFormItem>
        <CFormItem label="Default">
          <CSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="default"
          />
        </CFormItem>
        <CFormItem label="Line">
          <CSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="line"
          />
        </CFormItem>
        <CFormItem label="Multiple actions">
          <CSelect
            value={selected}
            onValueChange={setSelected}
            loading={busy}
            options={options}
            multiple
            clearable
            filterable
            editMode="direct"
          />
        </CFormItem>
      </CForm>
      <p>
        Loading pauses selection, clearing and removal while search remains
        editable.
      </p>
    </CSpace>
  );
}
