import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

export default function FormValidate() {
  const formRef = useRef<FormInstance>(null);
  const [form, setForm] = useState<{
    name: string;
    age: InputNumberValue;
    date: string | number | Date | (string | number | Date | null | undefined)[] | null | undefined;
    section: string;
  }>({
    name: "",
    age: undefined,
    date: "",
    section: "",
  });
  const [status, setStatus] = useState("");

  return (
    <CForm
      ref={formRef}
      model={form}
      style={{ maxWidth: 600 }}
      onModelChange={next => setForm({
        name: String(next.name ?? ""),
        age: typeof next.age === "number" ? next.age : undefined,
        date: next.date as typeof form.date,
        section: String(next.section ?? ""),
      })}
      onSubmit={({ errors }) => setStatus(errors ? "Please fix the invalid fields." : "Validation passed.")}
    >
      <CFormItem
        field="name"
        label="Username"
        rules={[
          { required: true, message: "Name is required" },
          { minLength: 5, message: "Must be at least 5 characters" },
        ]}
        validateTrigger={["change", "input"]}
      >
        <CInput
          value={form.name}
          placeholder="Please enter your username..."
          onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="age"
        label="Age"
        rules={[
          { required: true, message: "Age is required" },
          { type: "number", max: 200, message: "Age cannot exceed 200" },
        ]}
      >
        <CInputNumber
          value={form.age}
          placeholder="Please enter your age..."
          onValueChange={age => setForm(previous => ({ ...previous, age }))}
        />
      </CFormItem>
      <CFormItem
        field="date"
        label="Date"
        rules={[{ required: true, message: "Date is required" }]}
      >
        <CDate
          value={form.date}
          valueFormat="YYYY-MM-DD"
          placeholder="Please select a date..."
          onValueChange={date => setForm(previous => ({ ...previous, date }))}
        />
      </CFormItem>
      <CFormItem
        field="section"
        label="Section"
        rules={[{ match: /section one/, message: "Must select Section One" }]}
      >
        <CSelect
          value={form.section}
          placeholder="Please select..."
          clearable
          onValueChange={section => setForm(previous => ({ ...previous, section: typeof section === "string" ? section : "" }))}
        >
          <COption value="section one">Section One</COption>
          <COption value="section two">Section Two</COption>
          <COption value="section three">Section Three</COption>
        </CSelect>
      </CFormItem>
      <CFormItem>
        <CSpace>
          <CButton htmlType="submit" status="primary">Submit</CButton>
          <CButton onClick={() => { formRef.current?.resetFields(); setStatus(""); }}>Reset</CButton>
        </CSpace>
      </CFormItem>
      {status && <p role="status">{status}</p>}
    </CForm>
  );
}
