import { useState } from "react";
import type { SelectProps } from "@cedar-design/ui-react/select";
const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
  { value: "guangzhou", label: "Guangzhou" },
];
export default function LoadingIndicator() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<SelectProps["value"]>("beijing");
  const [selected, setSelected] = useState<SelectProps["value"]>(["beijing"]);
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
