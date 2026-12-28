import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormBeforeFieldCommit, FormInstance, FormRules } from "@cedar-design/ui-react/form";

type Scenario = "success" | "failure" | "reset" | "disabled" | "readonly";

const scenarios: { value: Scenario; label: string }[] = [
  { value: "success", label: "保存成功" },
  { value: "failure", label: "保存失败，保留草稿" },
  { value: "reset", label: "等待期间重置表单" },
  { value: "disabled", label: "等待期间设为禁用" },
  { value: "readonly", label: "等待期间设为只读" },
];

const choices = [
  { value: "dev", label: "研发" },
  { value: "design", label: "设计" },
];

const rules: FormRules = {
  title: [
    {
      validator: (value, callback) => {
        callback(value ? undefined : "名称必填");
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
  const [result, setResult] = useState("尚未保存");
  const [model, setModel] = useState({
    title: "原名称",
    note: "原备注",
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
              ? "保存已取消，旧结果不会提交"
              : error
                ? "保存失败，保留草稿"
                : "保存成功",
          );
          if (error) reject(new Error("模拟保存失败，请重试"));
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
      setResult("模拟保存中（1.2 秒）");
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
      <CFormItem layout="vertical" size="sm" label="异步保存场景">
        <CRadioGroup
          value={scenario}
          aria-label="异步保存场景"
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
        禁用状态示例
      </CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>
        只读状态示例
      </CCheckbox>
      <p>
        编辑名称、备注或部门并保存，模拟等待 1.2 秒。选择保存结果，或在等待时禁用、只读、重置，观察草稿是否提交。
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
        <CFormItem field="title" label="事务名称">
          <CInput
            value={model.title}
            beforeCommit={save}
            onValueChange={title => setModel(previous => ({ ...previous, title: title ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="note" label="事务备注">
          <CTextarea
            value={model.note}
            beforeCommit={save}
            onValueChange={note => setModel(previous => ({ ...previous, note: note ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="事务部门">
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
        <CButton onClick={() => formRef.current?.resetFields()}>重置状态示例</CButton>
      </CSpace>
      <p role="status" aria-label="事务保存状态">
        {result}
      </p>
      <pre
        aria-label="事务当前模型"
        style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}
      >
        {JSON.stringify(model)}
      </pre>
    </CSpace>
  );
}
