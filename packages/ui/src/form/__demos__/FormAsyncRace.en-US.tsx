import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

interface ValidationRequest {
  value: unknown;
  resolve: (error?: string) => void;
}

export default function FormAsyncRace() {
  const inputId = useId();
  const form = useRef<FormInstance>(null);
  const requests = useRef<ValidationRequest[]>([]);
  const lastRun = useRef(0);
  const [model, setModel] = useState({ name: "" });
  const [pending, setPending] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [checked, setChecked] = useState("");
  const [result, setResult] = useState("Not checked");

  const rule = useMemo<FormRule>(() => ({
    validator: async (value, done) => {
      const error = await new Promise<string | undefined>(resolve => {
        requests.current.push({ value, resolve });
        setPending(requests.current.length);
      });
      done(error);
    },
  }), []);

  useEffect(() => () => {
    lastRun.current++;
    requests.current.splice(0).forEach(request => request.resolve());
  }, []);

  async function validate(all: boolean) {
    const instance = form.current;
    if (!instance) return;
    const run = ++lastRun.current;
    setChecked(model.name);
    setResult("Checking");
    const errors = await (all ? instance.validate() : instance.validateField("name"));
    if (run === lastRun.current) setResult(errors ? "Failed" : "Passed");
  }

  function complete(newest: boolean) {
    const request = newest ? requests.current.pop() : requests.current.shift();
    if (!request) return;
    setPending(requests.current.length);
    request.resolve(request.value === "admin" ? undefined : "Username must be admin");
  }

  return (
    <section aria-label="Asynchronous validation response order">
      <p>This local rule only accepts admin. Start two checks with different names, then return the newer result first.</p>
      <CForm ref={form} model={model} layout="vertical" editMode="direct" disabled={disabled} readOnly={readOnly}
        onModelChange={next => setModel({ name: String(next.name ?? "") })}>
        {mounted && <CForm.Item field="name" label="Username" htmlFor={inputId} rules={rule} validateTrigger={[]} feedback>
          <CInput id={inputId} value={model.name} placeholder="Enter admin"
            onValueChange={name => setModel({ name: name ?? "" })}/>
        </CForm.Item>}
      </CForm>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12 }}>
        <label><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.currentTarget.checked)}/> Disable form</label>
        <label><input type="checkbox" checked={readOnly} onChange={event => setReadOnly(event.currentTarget.checked)}/> Make form read-only</label>
        <label><input type="checkbox" checked={mounted} onChange={event => setMounted(event.currentTarget.checked)}/> Mount username field</label>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <CButton disabled={!mounted} onClick={() => void validate(false)}>Validate username</CButton>
        <CButton disabled={!mounted} onClick={() => void validate(true)}>Validate form</CButton>
        <CButton disabled={!pending} onClick={() => complete(false)}>Return oldest result</CButton>
        <CButton disabled={!pending} onClick={() => complete(true)}>Return newest result</CButton>
        <CButton disabled={!mounted} onClick={() => {
          lastRun.current++;
          form.current?.setFields({ name: { status: "danger", message: "Server rejected this username" } });
          setResult("Server error set");
        }}>Set server error</CButton>
        <CButton onClick={() => {
          lastRun.current++;
          form.current?.clearValidate();
          setResult("Validation cleared");
        }}>Clear validation</CButton>
        <CButton onClick={() => {
          lastRun.current++;
          form.current?.resetFields();
          setChecked("");
          setResult("Form reset");
        }}>Reset form</CButton>
      </div>
      <p role="status">Validation {result} · Pending checks {pending}</p>
      <p>Last checked {checked || "(empty)"}</p>
      <pre>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
