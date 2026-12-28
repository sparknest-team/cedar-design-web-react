import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormRule } from "@cedar-design/ui-react/form";

interface PendingTask {
  value: unknown;
  resolve: (result: boolean | string) => void;
}

export default function FormSubmitInputs() {
  const id = useId();
  const pendingRef = useRef<PendingTask[]>([]);
  const [name, setName] = useState("allowed");
  const [pendingCount, setPendingCount] = useState(0);
  const [submissions, setSubmissions] = useState(0);
  const [snapshot, setSnapshot] = useState("-");

  useEffect(() => () => {
    const tasks = pendingRef.current.splice(0);
    tasks.forEach(task => task.resolve(false));
  }, []);

  const rules = useMemo<FormRule[]>(
    () => [
      {
        validator: async (value, callback) => {
          const result = await new Promise<boolean | string>(resolve => {
            pendingRef.current.push({ value, resolve });
            setPendingCount(pendingRef.current.length);
          });
          callback(result === true ? undefined : String(result));
        },
      },
    ],
    [],
  );

  function complete() {
    const task = pendingRef.current.shift();
    if (!task) return;
    setPendingCount(pendingRef.current.length);
    task.resolve(task.value === "allowed" ? true : "请输入 allowed");
  }

  return (
    <section>
      <p>提交后修改输入，再返回旧结果：提交次数仍为 0。重新提交并返回本次结果，才会通知。</p>
      <CForm
        model={{ name }}
        editMode="direct"
        onModelChange={next => setName(String(next.name ?? ""))}
        onSubmit={data => {
          setSubmissions(count => count + 1);
          setSnapshot(JSON.stringify({ values: data.values, valid: !data.errors }));
        }}
      >
        <CFormItem field="name" label="名称" htmlFor={id} rules={rules} validateTrigger={[]} feedback>
          <CInput id={id} value={name} editMode="direct" onValueChange={value => setName(value ?? "")} />
        </CFormItem>
        <CSpace>
          <CButton htmlType="submit">提交</CButton>
          <CButton htmlType="button" disabled={pendingCount === 0} onClick={complete}>
            返回最早结果
          </CButton>
        </CSpace>
      </CForm>
      <p role="status">
        提交次数：{submissions}；等待中：{pendingCount}
      </p>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {snapshot}
      </pre>
    </section>
  );
}
