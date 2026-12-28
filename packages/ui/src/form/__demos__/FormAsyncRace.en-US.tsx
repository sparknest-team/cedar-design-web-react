import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

interface ValidationRequest {
  value: unknown;
  resolve: (result: true | string) => void;
}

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

export default function FormAsyncRace() {
  const demoId = useId();
  const formRef = useRef<FormInstance>(null);
  const requests = useRef<ValidationRequest[]>([]);
  const lastRun = useRef(0);
  const [model, setModel] = useState({ name: "" });
  const [pending, setPending] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [checkedValue, setCheckedValue] = useState("");
  const [result, setResult] = useState("Not validated");

  const rules = useMemo<FormRule[]>(() => [
    {
      validator: async (value, callback) => {
        const answer = await new Promise<true | string>(resolve => {
          requests.current.push({ value, resolve });
          setPending(requests.current.length);
        });
        callback(answer === true ? undefined : answer);
      },
    },
  ], []);

  useEffect(() => () => {
    lastRun.current++;
    requests.current.splice(0).forEach(request => request.resolve(true));
  }, []);

  async function validateScope(all: boolean) {
    const current = ++lastRun.current;
    setCheckedValue(model.name);
    setResult("Validating");
    const errors = await (all ? formRef.current?.validate() : formRef.current?.validateField("name"));
    if (current === lastRun.current) setResult(errors ? "Invalid" : "Valid");
  }

  function complete(latest: boolean) {
    const task = latest ? requests.current.pop() : requests.current.shift();
    if (!task) return;
    setPending(requests.current.length);
    task.resolve(task.value === "admin" ? true : "Username must be admin");
  }

  return (
    <section aria-label="Asynchronous validation response order">
      <p>The local async rule accepts only admin; return the oldest or newest result locally.</p>
      <CForm
        ref={formRef}
        model={model}
        disabled={disabled}
        readOnly={readOnly}
        onModelChange={next => setModel({ name: String(next.name ?? "") })}
      >
        {mounted && (
          <CFormItem field="name" label="Username" htmlFor={demoId} rules={rules} validateTrigger={[]} feedback>
            <CInput
              id={demoId}
              value={model.name}
              placeholder="Enter admin"
              onValueChange={name => setModel({ name: name ?? "" })}
            />
          </CFormItem>
        )}
      </CForm>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12 }}>
        <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
          Disable async form
        </CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>
          Readonly async form
        </CCheckbox>
        <CCheckbox checked={mounted} onValueChange={checked => setMounted(checked === true)}>
          Mount async field
        </CCheckbox>
      </div>
      <CSpace wrap>
        <CButton disabled={!mounted} onClick={() => void validateScope(false)}>Validate field</CButton>
        <CButton disabled={!mounted} onClick={() => void validateScope(true)}>Validate whole form</CButton>
        <CButton disabled={!pending} onClick={() => complete(false)}>Resolve oldest</CButton>
        <CButton disabled={!pending} onClick={() => complete(true)}>Resolve newest</CButton>
        <CButton
          disabled={!mounted}
          onClick={() => {
            lastRun.current++;
            formRef.current?.setFields({ name: { status: "danger", message: "Simulated server rejection" } });
            setResult("Server error");
          }}
        >
          Set server error
        </CButton>
        <CButton
          onClick={() => {
            lastRun.current++;
            formRef.current?.clearValidate();
            setResult("Cleared");
          }}
        >
          Clear validation
        </CButton>
        <CButton
          onClick={() => {
            lastRun.current++;
            formRef.current?.resetFields();
            setCheckedValue("");
            setResult("Reset");
          }}
        >
          Reset
        </CButton>
      </CSpace>
      <p role="status">Validation result: {result}; Awaiting result: {pending}</p>
      <p>Value under validation: {checkedValue || "Empty"}</p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
