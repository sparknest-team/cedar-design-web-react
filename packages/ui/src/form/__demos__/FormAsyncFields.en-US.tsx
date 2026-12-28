import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

interface PendingTask {
  field: "name" | "code";
  value: unknown;
  resolve: (result: true | string) => void;
}

export default function FormAsyncFields() {
  const id = useId();
  const formRef = useRef<FormInstance>(null);
  const runRef = useRef(0);
  const pendingRef = useRef<PendingTask[]>([]);

  const [model, setModel] = useState({ name: "", code: "" });
  const [pending, setPending] = useState<PendingTask[]>([]);
  const [submissions, setSubmissions] = useState(0);
  const [submittedResult, setSubmittedResult] = useState("-");
  const [result, setResult] = useState("Not validated");

  function syncPending(next: PendingTask[]) {
    pendingRef.current = next;
    setPending(next);
  }

  useEffect(() => () => {
    runRef.current++;
    const tasks = pendingRef.current.splice(0);
    tasks.forEach(task => task.resolve(true));
  }, []);

  function createRules(field: "name" | "code"): FormRule[] {
    return [
      {
        validator: async (value, callback) => {
          const answer = await new Promise<true | string>(resolve => {
            syncPending([...pendingRef.current, { field, value, resolve }]);
          });
          callback(answer === true ? undefined : answer);
        },
      },
    ];
  }

  const nameRules = useMemo(() => createRules("name"), []);
  const codeRules = useMemo(() => createRules("code"), []);

  async function validate() {
    const current = ++runRef.current;
    setResult("Validating");
    const errors = await formRef.current?.validate();
    if (current === runRef.current) setResult(errors ? "Invalid" : "Valid");
  }

  function complete(field: "name" | "code", latest = false) {
    const tasks = pendingRef.current.filter(item => item.field === field);
    const task = latest ? tasks.at(-1) : tasks[0];
    if (!task) return;
    syncPending(pendingRef.current.filter(item => item !== task));
    task.resolve(
      task.value === (field === "name" ? "admin" : "1234")
        ? true
        : field === "name"
          ? "Username must be admin"
          : "The code must be 1234",
    );
  }

  function reset() {
    runRef.current++;
    formRef.current?.resetFields();
    setResult("Reset");
  }

  function clear() {
    runRef.current++;
    formRef.current?.clearValidate();
    setResult("Cleared");
  }

  function serverError() {
    runRef.current++;
    formRef.current?.setFields({
      name: { status: "danger", message: "Simulated server rejection" },
    });
    setResult("Server error");
  }

  const namePending = pending.filter(item => item.field === "name").length;
  const codePending = pending.filter(item => item.field === "code").length;

  return (
    <section>
      <p>Two independent local Promise rules accept admin and 1234 respectively; settle each field manually.</p>
      <CForm
        ref={formRef}
        model={model}
        onModelChange={next => setModel({
          name: String(next.name ?? ""),
          code: String(next.code ?? ""),
        })}
        onSubmit={({ errors }) => {
          setSubmissions(count => count + 1);
          setSubmittedResult(errors ? "Invalid" : "Valid");
        }}
      >
        <CFormItem field="name" label="Username" htmlFor={`${id}-name`} rules={nameRules} validateTrigger={[]} feedback>
          <CInput
            id={`${id}-name`}
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="code" label="Code" htmlFor={`${id}-code`} rules={codeRules} validateTrigger={[]} feedback>
          <CInput
            id={`${id}-code`}
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code: code ?? "" }))}
          />
        </CFormItem>
        <CButton htmlType="submit">Native async submit</CButton>
      </CForm>
      <CSpace wrap style={{ marginBlock: 12 }}>
        <CButton onClick={clear}>Clear validation</CButton>
        <CButton onClick={serverError}>Set server error</CButton>
        <CButton onClick={() => void validate()}>Validate both fields</CButton>
        <CButton disabled={namePending === 0} onClick={() => complete("name")}>
          Return username result
        </CButton>
        <CButton disabled={codePending === 0} onClick={() => complete("code")}>
          Return code result
        </CButton>
        <CButton disabled={namePending === 0} onClick={() => complete("name", true)}>
          Return latest username result
        </CButton>
        <CButton disabled={codePending === 0} onClick={() => complete("code", true)}>
          Return latest code result
        </CButton>
        <CButton onClick={reset}>Reset both fields</CButton>
      </CSpace>
      <p>
        Native submit: {submissions}; Result: {submittedResult}
      </p>
      <p role="status">
        Result: {result}; Waiting for username: {namePending}; Waiting for code: {codePending}
      </p>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(model, null, 2)}
      </pre>
    </section>
  );
}
