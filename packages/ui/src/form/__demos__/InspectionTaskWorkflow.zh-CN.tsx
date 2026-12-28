import { useEffect, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const emptyTask = () => ({ title: "", department: "ops", priority: "normal" });
const departments = [
  { value: "ops", label: "运营部" },
  { value: "engineering", label: "研发部" },
  { value: "design", label: "设计部" },
];
const priorities = [
  { value: "normal", label: "普通" },
  { value: "urgent", label: "紧急" },
];
const titleRule = {
  validator(value: unknown, done: (error?: string) => void) {
    done(typeof value === "string" && value.trim() ? undefined : "请输入任务名称。");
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
  const [message, setMessage] = useState("填写任务名称后预览提交信息。");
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
    setTask({ title: "巡检展厅设备", department: "ops", priority: "urgent" });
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
        setMessage("保存失败，草稿已保留。");
        return;
      }
      setRetry(false);
      setSaved(record);
      setStage("saved");
      setMessage("任务记录已创建。");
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
    setMessage("流程已重置。");
    form.current?.clearValidate();
  }

  return (
    <section aria-label="巡检任务流程" style={{ display: "grid", gap: 12, width: "100%", minWidth: 0 }}>
      <ol aria-label="任务流程" style={{ display: "flex", flexWrap: "wrap", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
        <li aria-current={stage === "edit" ? "step" : undefined} style={stepStyle(stage === "edit")}>
          01 填写与校验
        </li>
        <li aria-current={stage === "review" ? "step" : undefined} style={stepStyle(stage === "review")}>
          02 预览与提交
        </li>
        <li aria-current={stage === "saved" ? "step" : undefined} style={stepStyle(stage === "saved")}>
          03 已提交记录
        </li>
      </ol>
      {stage === "edit" && (
        <CForm
          aria-label="巡检任务"
          ref={form}
          layout="vertical"
          model={task}
          onSubmitFailed={() => setMessage("请填写必填项后再提交。")}
          onSubmitSuccess={() => {
            setRetry(false);
            setStage("review");
            setMessage("保存前请核对任务信息。");
          }}
        >
          <CForm.Item field="title" label="任务名称" rules={titleRule} feedback>
            <CInput
              editMode="direct"
              placeholder="例如：巡检展厅设备"
              value={task.title}
              onValueChange={title => setTask(previous => ({ ...previous, title: title ?? "" }))}
            />
          </CForm.Item>
          <CForm.Item field="department" label="负责部门">
            <CSelect
              editMode="direct"
              options={departments}
              value={task.department}
              onValueChange={department => {
                if (typeof department === "string") setTask(previous => ({ ...previous, department }));
              }}
            />
          </CForm.Item>
          <CForm.Item field="priority" label="任务优先级">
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
            <CButton htmlType="submit" status="primary">校验并预览</CButton>
            <CButton onClick={fill}>填入示例数据</CButton>
          </CSpace>
        </CForm>
      )}
      {stage === "review" && (
        <section aria-label="确认巡检任务">
          <h4>确认巡检任务</h4>
          <dl style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 8 }}>
            <dt>任务名称</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>{task.title}</dd>
            <dt>负责部门</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {departments.find(option => option.value === task.department)?.label}
            </dd>
            <dt>任务优先级</dt>
            <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
              {priorities.find(option => option.value === task.priority)?.label}
            </dd>
          </dl>
          <CCheckbox checked={failNext} disabled={busy} onValueChange={value => setFailNext(value === true)}>
            模拟下次保存失败
          </CCheckbox>
          <div style={{ marginTop: 8 }}>
            <CSpace wrap>
              <CButton status="primary" loading={busy} disabled={busy} onClick={save}>
                {retry ? "重试提交" : "确认提交"}
              </CButton>
              <CButton disabled={busy} onClick={() => { setStage("edit"); setMessage(""); }}>
                返回编辑
              </CButton>
            </CSpace>
          </div>
        </section>
      )}
      {stage === "saved" && (
        <div>
          <h4>任务已创建</h4>
          <p>{saved?.title} · {saved?.priority === "urgent" ? "紧急处理" : "普通处理"}</p>
          <CButton onClick={() => { setStage("edit"); setMessage(""); }}>继续编辑</CButton>
        </div>
      )}
      <p role="status" aria-live="polite">{busy ? "正在本地保存…" : message}</p>
      <CCollapse defaultValue={["records"]}>
        <CCollapseItem name="records" title="查看已提交记录">
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
            {saved ? JSON.stringify(saved, null, 2) : "还没有提交记录。"}
          </pre>
        </CCollapseItem>
      </CCollapse>
      <div>
        <CButton onClick={reset}>重置流程</CButton>
      </div>
      <small style={{ display: "block", color: "var(--c-sys-color-content-secondary)" }}>
        本例使用本地模拟保存，不访问业务服务。校验、确认、保存与失败恢复由业务流程组合。
      </small>
    </section>
  );
}
