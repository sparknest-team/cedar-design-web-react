import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

const sourceRules: FormRule[] = [{ required: true, message: "Enter source code" }];
const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  margin: "8px 0 0",
  padding: 12,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-color-fill-1)",
  color: "var(--c-color-text-2)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function CrossFieldSubmit() {
  const id = useId();
  const formRef = useRef<FormInstance>(null);
  const [model, setModel] = useState({ source: "", confirmation: "" });
  const [result, setResult] = useState("Not submitted");
  const [submissions, setSubmissions] = useState(0);
  const [snapshot, setSnapshot] = useState("");
  const [paused, setPaused] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const pausedRef = useRef(paused);
  const sourceRef = useRef(model.source);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    sourceRef.current = model.source;
  }, [model.source]);
  const pendingRef = useRef<Array<() => void>>([]);
  const epochRef = useRef(0);

  function cleanup() {
    epochRef.current++;
    const tasks = pendingRef.current.splice(0);
    setPendingCount(0);
    tasks.forEach(resolve => resolve());
  }

  useEffect(() => cleanup, []);

  const confirmationRules = useMemo<FormRule[]>(() => [{
    validator: async (value, callback) => {
      if (pausedRef.current) {
        await new Promise<void>(resolve => {
          pendingRef.current.push(resolve);
          setPendingCount(pendingRef.current.length);
        });
      }
      if (!value || value !== sourceRef.current) {
        callback("Enter the same nonempty code twice.");
      } else {
        callback();
      }
    },
  }], []);

  function complete() {
    const resolve = pendingRef.current.shift();
    setPendingCount(pendingRef.current.length);
    resolve?.();
  }

  async function validateConfirmation() {
    const current = ++epochRef.current;
    const errors = await formRef.current?.validateField("confirmation");
    if (current === epochRef.current) {
      setResult(errors ? "Confirmation invalid" : "Confirmation valid");
    }
  }

  return (
    <section>
      <p>
        Use local sample codes. Validation compares the confirmation with the current code. Editing the code does not revalidate dependent fields.
      </p>
      <CForm
        ref={formRef}
        model={model}
        onModelChange={next => {
          const nextSource = String(next.source ?? "");
          sourceRef.current = nextSource;
          setModel({
            source: nextSource,
            confirmation: String(next.confirmation ?? ""),
          });
        }}
        onSubmit={({ errors, values }) => {
          setSubmissions(count => count + 1);
          setResult(errors ? "Invalid" : "Valid");
          setSnapshot(JSON.stringify(values));
        }}
        onReset={() => {
          cleanup();
          setResult("Reset");
          setSnapshot("");
        }}
      >
        <CFormItem
          field="source"
          label="Source code"
          htmlFor={`${id}-source`}
          rules={sourceRules}
          validateTrigger={[]}
          feedback
        >
          <CInput
            id={`${id}-source`}
            value={model.source}
            onValueChange={source => {
              const nextSource = source ?? "";
              sourceRef.current = nextSource;
              setModel(previous => ({ ...previous, source: nextSource }));
            }}
          />
        </CFormItem>
        <CFormItem
          field="confirmation"
          label="Confirm code"
          htmlFor={`${id}-confirmation`}
          rules={confirmationRules}
          validateTrigger={[]}
          feedback
        >
          <CInput
            id={`${id}-confirmation`}
            value={model.confirmation}
            onValueChange={confirmation => setModel(previous => ({ ...previous, confirmation: confirmation ?? "" }))}
          />
        </CFormItem>
        <CSpace wrap>
          <CButton htmlType="submit">Submit code</CButton>
          <CButton onClick={() => void validateConfirmation()}>Validate confirmation only</CButton>
          <CButton htmlType="reset">Reset code</CButton>
        </CSpace>
      </CForm>
      <p role="status">Result: {result}; Submission count: {submissions}</p>
      <CSpace wrap>
        <CButton
          htmlType="button"
          aria-pressed={paused}
          onClick={() => {
            setPaused(value => {
              const next = !value;
              pausedRef.current = next;
              return next;
            });
          }}
        >
          Pause cross-field validation
        </CButton>
        <CButton htmlType="button" disabled={!pendingCount} onClick={complete}>
          Return cross-field result
        </CButton>
      </CSpace>
      <p>Wait: {pendingCount}</p>
      <pre style={outputStyle}>Model: {JSON.stringify(model)}</pre>
      <pre style={outputStyle}>Last submitted value: {snapshot || "-"}</pre>
    </section>
  );
}
