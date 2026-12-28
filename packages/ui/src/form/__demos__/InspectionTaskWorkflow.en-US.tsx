import { useEffect, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const emptyTask = () => ({ title: "", department: "ops", priority: "normal" });
const departments = [
  { value: "ops", label: "Operations" },
  { value: "engineering", label: "Engineering" },
  { value: "design", label: "Design" },
];
const priorities = [
  { value: "normal", label: "Normal" },
  { value: "urgent", label: "Urgent" },
];
const titleRule = {
  validator(value: unknown, done: (error?: string) => void) {
    done(typeof value === "string" && value.trim() ? undefined : "Enter a task name.");
  },
};

const stepStyle = (active: boolean) => ({
  padding: "8px 12px",
  borderRadius: 8,
  background: "var(--c-sys-color-surface-muted)",
  color: active ? "var(--c-sys-color-action-primary)" : undefined,
  fontWeight: active ? 700 : undefined,
} as const);

export default function InspectionTaskWorkflow() {
  const [task, setTask] = useState(emptyTask);
  const [saved, setSaved] = useState<ReturnType<typeof emptyTask>>();
  const [stage, setStage] = useState<"edit" | "review" | "saved">("edit");
  const [message, setMessage] = useState("Fill in the task name to preview the submission.");
  const [busy, setBusy] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const [retry, setRetry] = useState(false);
  const form = useRef<FormInstance>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => {
    if (timer.current === undefined) return;
    clearTimeout(timer.current);
    timer.current = undefined;
    setBusy(false);
  }, []);

  function fill() {
    setTask({ title: "Inspect showroom equipment", department: "ops", priority: "urgent" });
    form.current?.clearValidate();
    setMessage("");
  }

  function save() {
    if (timer.current !== undefined) return;
    const record = { ...task };
    const shouldFail = failNext;
    setFailNext(false);
    setBusy(true);
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setBusy(false);
      if (shouldFail) {
        setRetry(true);
        setMessage("Could not save. Your draft is still available.");
        return;
      }
      setRetry(false);
      setSaved(record);
      setStage("saved");
      setMessage("Task record created.");
    }, 500);
  }

  function reset() {
    clearTimeout(timer.current);
    timer.current = undefined;
    setTask(emptyTask());
    setSaved(undefined);
    setStage("edit");
    setBusy(false);
    setFailNext(false);
    setRetry(false);
    setMessage("The workflow has been reset.");
    form.current?.clearValidate();
  }

  return (
    <section aria-label="Inspection workflow" style={{ display: "grid", gap: 12, width: "100%", minWidth: 0 }}>
      <ol aria-label="Task workflow" style={{ display: "flex", flexWrap: "wrap", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
        <li aria-current={stage === "edit" ? "step" : undefined} style={stepStyle(stage === "edit")}>
          01 Input and validation
        </li>
        <li aria-current={stage === "review" ? "step" : undefined} style={stepStyle(stage === "review")}>
          02 Review and submit
        </li>
        <li aria-current={stage === "saved" ? "step" : undefined} style={stepStyle(stage === "saved")}>
          03 Submitted record
        </li>
      </ol>
      {stage === "edit" && (
        <CForm
          aria-label="Inspection task"
          ref={form}
          layout="vertical"
          model={task}
          onSubmitFailed={() => setMessage("Complete the required fields before submitting.")}
          onSubmitSuccess={() => {
            setRetry(false);
            setStage("review");
            setMessage("Review the task before saving.");
          }}
        >
          <CForm.Item field="title" label="Task name" rules={titleRule} feedback>
            <CInput
              editMode="direct"
              placeholder="Example: Inspect showroom equipment"
              value={task.title}
              onValueChange={title => setTask(previous => ({ ...previous, title: title ?? "" }))}
            />
          </CForm.Item>
          <CForm.Item field="department" label="Responsible department">
            <CSelect
              editMode="direct"
              options={departments}
              value={task.department}
              onValueChange={department => {
                if (typeof department === "string") setTask(previous => ({ ...previous, department }));
              }}
            />
          </CForm.Item>
          <CForm.Item field="priority" label="Task priority">
            <CSelect
              editMode="direct"
              options={priorities}
              value={task.priority}
              onValueChange={priority => {
                if (typeof priority === "string") setTask(previous => ({ ...previous, priority }));
              }}
            />
          </CForm.Item>
          <CSpace wrap>
            <CButton htmlType="submit" status="primary">Validate and preview</CButton>
            <CButton onClick={fill}>Fill with sample data</CButton>
          </CSpace>
        </CForm>
      )}
      {stage === "review" && (
        <section aria-label="Confirm inspection task">
          <h4>Confirm inspection task</h4>
          <dl style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 8 }}>
            <dt>Task name</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>{task.title}</dd>
            <dt>Responsible department</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {departments.find(option => option.value === task.department)?.label}
            </dd>
            <dt>Task priority</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {priorities.find(option => option.value === task.priority)?.label}
            </dd>
          </dl>
          <CCheckbox checked={failNext} disabled={busy} onValueChange={value => setFailNext(value === true)}>
            Simulate the next save failing
          </CCheckbox>
          <div style={{ marginTop: 8 }}>
            <CSpace wrap>
              <CButton status="primary" loading={busy} disabled={busy} onClick={save}>
                {retry ? "Retry submission" : "Confirm submission"}
              </CButton>
              <CButton disabled={busy} onClick={() => { setStage("edit"); setMessage(""); }}>
                Back to editing
              </CButton>
            </CSpace>
          </div>
        </section>
      )}
      {stage === "saved" && (
        <div>
          <h4>Task created</h4>
          <p>{saved?.title} · {saved?.priority === "urgent" ? "Handle urgently" : "Default handler"}</p>
          <CButton onClick={() => { setStage("edit"); setMessage(""); }}>Continue editing</CButton>
        </div>
      )}
      <p role="status" aria-live="polite">{busy ? "Saving locally…" : message}</p>
      <CCollapse defaultValue={["records"]}>
        <CCollapseItem name="records" title="View submitted record">
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {saved ? JSON.stringify(saved, null, 2) : "No record has been submitted."}
          </pre>
        </CCollapseItem>
      </CCollapse>
      <div>
        <CButton onClick={reset}>Reset workflow</CButton>
      </div>
      <small style={{ display: "block", color: "var(--c-sys-color-content-secondary)" }}>
        This demo saves locally and shows how to combine validation, confirmation, saving, and recovery.
      </small>
    </section>
  );
}
