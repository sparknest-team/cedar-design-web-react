import { useState } from "react";
import type { SelectProps } from "@cedar-design/ui-react/select";
const options = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
];
export default function SelectEmptyValues() {
  const [status, setStatus] = useState<SelectProps["value"]>("");
  const [multiple, setMultiple] = useState<SelectProps["value"]>(["active"]);
  const [optional, setOptional] = useState<SelectProps["value"]>("active");
  return (
    <CSpace direction="column">
      <p>
        {" "}
        All uses an empty string as a valid option value. Clearing produces
        null.{" "}
      </p>
      <CForm model={{ status }} layout="vertical">
        <CFormItem field="status" label="Status">
          <CSelect
            value={status}
            onValueChange={setStatus}
            options={options}
            editMode="direct"
            clearable
            emptyValues={[null, undefined]}
            emptyValue={null}
          />
        </CFormItem>
      </CForm>
      <CButton onClick={() => setStatus("")}>Choose All</CButton>
      <p>
        {" "}
        Current model: <output>{JSON.stringify(status)}</output>
      </p>
      <CForm layout="vertical">
        <CFormItem label="Multiple: clear to []">
          <CSelect
            value={multiple}
            onValueChange={setMultiple}
            options={options}
            editMode="direct"
            multiple
            clearable
            emptyValue={() => []}
          />
          <output>{JSON.stringify(multiple)}</output>
        </CFormItem>
        <CFormItem label="Single: clear to undefined">
          <CSelect
            value={optional}
            onValueChange={setOptional}
            options={options}
            editMode="direct"
            clearable
            emptyValue={() => undefined}
          />
          <output>{String(optional)}</output>
        </CFormItem>
      </CForm>
    </CSpace>
  );
}
