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
  const [result, setResult] = useState("尚未校验");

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
    setResult("校验中");
    const errors = await formRef.current?.validate();
    if (current === runRef.current) setResult(errors ? "未通过" : "通过");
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
          ? "用户名必须是 admin"
          : "代码必须是 1234",
    );
  }

  function reset() {
    runRef.current++;
    formRef.current?.resetFields();
    setResult("已重置");
  }

  function clear() {
    runRef.current++;
    formRef.current?.clearValidate();
    setResult("已清空");
  }

  function serverError() {
    runRef.current++;
    formRef.current?.setFields({
      name: { status: "danger", message: "模拟服务端拒绝" },
    });
    setResult("服务端错误");
  }

  const namePending = pending.filter(item => item.field === "name").length;
  const codePending = pending.filter(item => item.field === "code").length;

  return (
    <section>
      <p>两个独立本地 Promise 规则分别接受 admin 和 1234；手动返回各字段，不访问网络。</p>
      <CForm
        ref={formRef}
        model={model}
        onModelChange={next => setModel({
          name: String(next.name ?? ""),
          code: String(next.code ?? ""),
        })}
        onSubmit={({ errors }) => {
          setSubmissions(count => count + 1);
          setSubmittedResult(errors ? "未通过" : "通过");
        }}
      >
        <CFormItem field="name" label="用户名" htmlFor={`${id}-name`} rules={nameRules} validateTrigger={[]} feedback>
          <CInput
            id={`${id}-name`}
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="code" label="代码" htmlFor={`${id}-code`} rules={codeRules} validateTrigger={[]} feedback>
          <CInput
            id={`${id}-code`}
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code: code ?? "" }))}
          />
        </CFormItem>
        <CButton htmlType="submit">原生异步提交</CButton>
      </CForm>
      <CSpace wrap style={{ marginBlock: 12 }}>
        <CButton onClick={clear}>清空校验</CButton>
        <CButton onClick={serverError}>写入服务端错误</CButton>
        <CButton onClick={() => void validate()}>校验两个字段</CButton>
        <CButton disabled={namePending === 0} onClick={() => complete("name")}>
          返回用户名结果
        </CButton>
        <CButton disabled={codePending === 0} onClick={() => complete("code")}>
          返回代码结果
        </CButton>
        <CButton disabled={namePending === 0} onClick={() => complete("name", true)}>
          返回最新用户名结果
        </CButton>
        <CButton disabled={codePending === 0} onClick={() => complete("code", true)}>
          返回最新代码结果
        </CButton>
        <CButton onClick={reset}>重置两个字段</CButton>
      </CSpace>
      <p>
        原生提交：{submissions}；结果：{submittedResult}
      </p>
      <p role="status">
        结果：{result}；用户名等待：{namePending}；代码等待：{codePending}
      </p>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(model, null, 2)}
      </pre>
    </section>
  );
}
