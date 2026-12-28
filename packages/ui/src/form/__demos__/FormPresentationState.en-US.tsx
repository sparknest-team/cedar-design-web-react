import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormBeforeFieldCommit, FormInstance, FormRules } from "@cedar-design/ui-react/form";

type Scenario = "success" | "failure" | "reset" | "disabled" | "readonly";

const scenarios: { value: Scenario; label: string }[] = [
  { value: "success", label: "Saved" },
  { value: "failure", label: "Save failed. Draft retained." },
  { value: "reset", label: "Reset form while waiting" },
  { value: "disabled", label: "Disable while waiting" },
  { value: "readonly", label: "Make read-only while waiting" },
];

const choices = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
];

const rules: FormRules = {
  title: [
    {
      validator: (value, callback) => {
        callback(value ? undefined : "Name is required");
      },
    },
  ],
};

interface PendingCommit {
  finish: (error: boolean, aborted?: boolean) => void;
}

export default function FormPresentationState() {
  const formRef = useRef<FormInstance>(null);
  const pendingRef = useRef<PendingCommit | undefined>(undefined);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [scenario, setScenario] = useState<Scenario>("success");
  const scenarioRef = useRef(scenario);
  useEffect(() => {
    scenarioRef.current = scenario;
  }, [scenario]);
  const [result, setResult] = useState("Not saved yet");
  const [model, setModel] = useState({
    title: "Original name",
    note: "Original notes",
    department: "dev",
  });

  useEffect(() => () => {
    pendingRef.current?.finish(false, true);
  }, []);

  const save = useCallback<FormBeforeFieldCommit>((_payload, _done, { signal }) => {
    return new Promise((resolve, reject) => {
      let timerId: ReturnType<typeof setTimeout> | undefined;
      let settled = false;

      const task: PendingCommit = {
        finish(error, aborted = false) {
          if (settled) return;
          settled = true;
          clearTimeout(timerId);
          signal.removeEventListener("abort", abort);
          if (pendingRef.current === task) pendingRef.current = undefined;
          setResult(
            aborted
              ? "Save canceled. The previous result will be discarded."
              : error
                ? "Save failed. Draft retained."
                : "Saved",
          );
          if (error) reject(new Error("Simulated save failed. Try again."));
          else resolve(aborted ? false : undefined);
        },
      };

      const abort = () => task.finish(false, true);
      if (signal.aborted) {
        abort();
        return;
      }
      signal.addEventListener("abort", abort, { once: true });
      pendingRef.current = task;
      setResult("Simulating save (1.2 seconds)");
      timerId = setTimeout(() => {
        const current = scenarioRef.current;
        if (current === "reset") formRef.current?.resetFields();
        else if (current === "disabled") setDisabled(true);
        else if (current === "readonly") setReadOnly(true);
        else task.finish(current === "failure");
      }, 1200);
    });
  }, []);

  const memoRules = useMemo(() => rules, []);

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="Asynchronous save">
        <CRadioGroup
          value={scenario}
          aria-label="Asynchronous save"
          options={scenarios}
          variant="enclosed"
          size="sm"
          onValueChange={value => {
            if (typeof value === "string") {
              const nextScenario = value as Scenario;
              scenarioRef.current = nextScenario;
              setScenario(nextScenario);
            }
          }}
        />
      </CFormItem>
      <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
        Disabled example
      </CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>
        Read-only example
      </CCheckbox>
      <p>
        Edit the name, notes or department, then save to simulate a delay of 1.2 seconds. Choose a save result or
        disable, lock or reset the form while waiting to see whether the draft is submitted.
      </p>
      <CForm
        ref={formRef}
        model={model}
        editMode="dblclick"
        disabled={disabled}
        readOnly={readOnly}
        rules={memoRules}
        onModelChange={next => setModel({
          title: String(next.title ?? ""),
          note: String(next.note ?? ""),
          department: String(next.department ?? ""),
        })}
      >
        <CFormItem field="title" label="Transaction name">
          <CInput
            value={model.title}
            beforeCommit={save}
            onValueChange={title => setModel(previous => ({ ...previous, title: title ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="note" label="Transaction notes">
          <CTextarea
            value={model.note}
            beforeCommit={save}
            onValueChange={note => setModel(previous => ({ ...previous, note: note ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="Transaction department">
          <CSelect
            value={model.department}
            options={choices}
            filterable
            beforeCommit={save}
            onValueChange={department =>
              setModel(previous => ({ ...previous, department: typeof department === "string" ? department : "" }))
            }
          />
        </CFormItem>
      </CForm>
      <CSpace>
        <CButton onClick={() => formRef.current?.resetFields()}>Reset state example</CButton>
      </CSpace>
      <p role="status" aria-label="Save status">
        {result}
      </p>
      <pre
        aria-label="Current transaction model"
        style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}
      >
        {JSON.stringify(model)}
      </pre>
    </CSpace>
  );
}
