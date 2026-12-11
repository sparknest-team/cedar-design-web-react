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
      onSubmit={({ errors }) => setStatus(errors ? "请修正未通过校验的字段。" : "表单校验通过。")}
    >
      <CFormItem
        field="name"
        label="用户名"
        rules={[
          { required: true, message: "请输入用户名" },
          { minLength: 5, message: "用户名至少需要 5 个字符" },
        ]}
        validateTrigger={["change", "input"]}
      >
        <CInput
          value={form.name}
          placeholder="请输入用户名..."
          onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="age"
        label="年龄"
        rules={[
          { required: true, message: "请输入年龄" },
          { type: "number", max: 200, message: "年龄不能超过 200" },
        ]}
      >
        <CInputNumber
          value={form.age}
          placeholder="请输入年龄..."
          onValueChange={age => setForm(previous => ({ ...previous, age }))}
        />
      </CFormItem>
      <CFormItem
        field="date"
        label="日期"
        rules={[{ required: true, message: "请选择日期" }]}
      >
        <CDate
          value={form.date}
          valueFormat="YYYY-MM-DD"
          placeholder="请选择日期..."
          onValueChange={date => setForm(previous => ({ ...previous, date }))}
        />
      </CFormItem>
      <CFormItem
        field="section"
        label="所属分组"
        rules={[{ match: /section one/, message: "必须选择分组一" }]}
      >
        <CSelect
          value={form.section}
          placeholder="请选择分组..."
          clearable
          onValueChange={section => setForm(previous => ({ ...previous, section: typeof section === "string" ? section : "" }))}
        >
          <COption value="section one">分组一</COption>
          <COption value="section two">分组二</COption>
          <COption value="section three">分组三</COption>
        </CSelect>
      </CFormItem>
      <CFormItem>
        <CSpace>
          <CButton htmlType="submit" status="primary">提交校验</CButton>
          <CButton onClick={() => { formRef.current?.resetFields(); setStatus(""); }}>重置</CButton>
        </CSpace>
      </CFormItem>
      {status && <p role="status">{status}</p>}
    </CForm>
  );
}
