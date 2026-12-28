import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

export default function FormAsyncValidate() {
  const demoId = useId();
  const formRef = useRef<FormInstance>(null);
  const pendingRef = useRef(new Map<ReturnType<typeof setTimeout>, () => void>());
  const generationRef = useRef(0);
  const submittedGenerationRef = useRef(-1);

  const [form, setForm] = useState({ name: "", post: "", isRead: false });
  const [result, setResult] = useState("Not submitted");
  const [submitting, setSubmitting] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const cancelPending = useCallback(() => {
    generationRef.current++;
    pendingRef.current.forEach((resolve, timer) => {
      clearTimeout(timer);
      resolve();
    });
    pendingRef.current.clear();
    setPendingCount(0);
    setSubmitting(false);
  }, []);

  useEffect(() => cancelPending, [cancelPending]);

  const rules = useMemo<FormRule[]>(
    () => [
      {
        validator: (value, callback) =>
          new Promise<void>(resolve => {
            const current = generationRef.current;
            const timer = setTimeout(() => {
              pendingRef.current.delete(timer);
              setPendingCount(pendingRef.current.size);
              if (current === generationRef.current && value !== "admin") {
                callback("Username must be admin");
              } else {
                callback();
              }
              resolve();
            }, 600);
            pendingRef.current.set(timer, resolve);
            setPendingCount(pendingRef.current.size);
          }),
      },
    ],
    [],
  );

  function beginSubmit() {
    submittedGenerationRef.current = generationRef.current;
    setSubmitting(true);
    setResult("Validating");
  }

  function handleSubmit({ errors }: { errors?: unknown }) {
    if (submittedGenerationRef.current !== generationRef.current) return;
    setSubmitting(false);
    setResult(errors ? "Invalid" : "Valid");
  }

  function handleReset() {
    cancelPending();
    setResult("Reset");
  }

  function setStatus() {
    formRef.current?.setFields({
      name: { status: "danger", message: "Simulate server username error" },
      post: { status: "danger", message: "Simulate server role error" },
    });
    setResult("Server error displayed");
  }

  return (
    <section onSubmitCapture={beginSubmit}>
      <p>Local async validation accepts only the username admin, delay 600ms, runs locally.</p>
      <CForm
        ref={formRef}
        model={form}
        onModelChange={next => setForm({
          name: String(next.name ?? ""),
          post: String(next.post ?? ""),
          isRead: next.isRead === true,
        })}
        onSubmit={handleSubmit}
        onReset={handleReset}
      >
        <CFormItem field="name" label="Username" htmlFor={`${demoId}-name`} rules={rules} feedback>
          <CInput
            id={`${demoId}-name`}
            value={form.name}
            placeholder="Enter admin"
            onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="post" label="Role" htmlFor={`${demoId}-post`}>
          <CInput
            id={`${demoId}-post`}
            value={form.post}
            placeholder="Enter a job title"
            onValueChange={post => setForm(previous => ({ ...previous, post: post ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="isRead">
          <CCheckbox
            checked={form.isRead}
            onValueChange={checked => setForm(previous => ({ ...previous, isRead: checked === true }))}
          >
            I have read the instructions
          </CCheckbox>
        </CFormItem>
        <CFormItem>
          <CSpace>
            <CButton htmlType="submit" status="primary" loading={submitting}>
              Submit
            </CButton>
            <CButton htmlType="reset">Reset</CButton>
            <CButton onClick={setStatus}>Simulate server error</CButton>
          </CSpace>
        </CFormItem>
      </CForm>
      <p role="status">
        Submission result: {result}; Active validations: {pendingCount}
      </p>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </section>
  );
}
