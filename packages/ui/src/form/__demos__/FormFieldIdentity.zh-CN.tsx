import { useId, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-sys-color-surface-muted)",
  color: "var(--c-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormFieldIdentity() {
  const id = useId();
  const form = useRef<FormInstance>(null);
  const [model, setModel] = useState({ a: "A 初始值", b: "B 初始值" });
  const [field, setField] = useState<"a" | "b" | "">("a");
  const [submissions, setSubmissions] = useState(0);
  const [result, setResult] = useState("-");

  function reset() {
    if (field) form.current?.resetFields(field);
  }

  return (
    <section>
      <p>同一个 FormItem 切换 A/B：编辑后重置，各自回到第一次绑定时的初值。</p>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="绑定字段"
        style={{ marginBlockEnd: 12 }}
        value={field}
        options={[
          { label: "绑定 A", value: "a" },
          { label: "绑定 B", value: "b" },
          { label: "取消绑定", value: "" },
        ]}
        onValueChange={next => {
          if (next === "a" || next === "b" || next === "") setField(next);
        }}
      />
      <CForm
        ref={form}
        model={model}
        editMode="direct"
        onModelChange={next => setModel({ a: String(next.a ?? ""), b: String(next.b ?? "") })}
        onSubmit={({ errors }) => {
          setSubmissions(count => count + 1);
          setResult(errors ? "未通过" : "通过");
        }}
      >
        <CFormItem
          field={field}
          label={field ? `字段 ${field.toUpperCase()}` : "未绑定"}
          htmlFor={id}
          required
          feedback
          validateTrigger={[]}
        >
          {field ? (
            <CInput
              id={id}
              value={model[field]}
              editMode="direct"
              onValueChange={value => setModel(previous => ({ ...previous, [field]: value ?? "" }))}
            />
          ) : (
            <span>尚未绑定字段</span>
          )}
        </CFormItem>
        <CSpace>
          <CButton htmlType="button" disabled={!field} onClick={reset}>重置当前字段</CButton>
          <CButton htmlType="submit" disabled={!field}>校验并提交</CButton>
        </CSpace>
      </CForm>
      <p role="status">
        当前字段：{field || "-"}；提交次数：{submissions}；结果：{result}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model)}</pre>
    </section>
  );
}
