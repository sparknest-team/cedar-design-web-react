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
  const [model, setModel] = useState({ a: "A initial", b: "B initial" });
  const [field, setField] = useState<"a" | "b" | "">("a");
  const [submissions, setSubmissions] = useState(0);
  const [result, setResult] = useState("-");

  function reset() {
    if (field) form.current?.resetFields(field);
  }

  return (
    <section>
      <p>The same item retains a separate initial value for each field.</p>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Bound field"
        style={{ marginBlockEnd: 12 }}
        value={field}
        options={[
          { label: "Bind A", value: "a" },
          { label: "Bind B", value: "b" },
          { label: "Unbind", value: "" },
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
          setResult(errors ? "invalid" : "valid");
        }}
      >
        <CFormItem
          field={field}
          label={field ? `Field ${field.toUpperCase()}` : "Unbound"}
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
            <span>No bound field</span>
          )}
        </CFormItem>
        <CSpace>
          <CButton htmlType="button" disabled={!field} onClick={reset}>Reset current</CButton>
          <CButton htmlType="submit" disabled={!field}>Validate and submit</CButton>
        </CSpace>
      </CForm>
      <p role="status">
        Field: {field || "-"}; submissions: {submissions}; result: {result}
      </p>
      <pre style={outputStyle}>{JSON.stringify(model)}</pre>
    </section>
  );
}
