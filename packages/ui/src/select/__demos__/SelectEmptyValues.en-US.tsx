import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
];
export default function SelectEmptyValues() {
  const [status, setStatus] = useState<DemoSelectValue>("");
  const [multiple, setMultiple] = useState<DemoSelectValue>(["active"]);
  const [optional, setOptional] = useState<DemoSelectValue>("active");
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
