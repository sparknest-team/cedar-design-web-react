import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

export default function FormAsyncValidate() {
  const demoId = useId();
  const formRef = useRef<FormInstance>(null);
  const pendingRef = useRef(new Map<ReturnType<typeof setTimeout>, () => void>());
  const generationRef = useRef(0);
  const submittedGenerationRef = useRef(-1);

  const [form, setForm] = useState({ name: "", post: "", isRead: false });
  const [result, setResult] = useState("尚未提交");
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
                callback("用户名必须是 admin");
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
    setResult("校验中");
  }

  function handleSubmit({ errors }: { errors?: unknown }) {
    if (submittedGenerationRef.current !== generationRef.current) return;
    setSubmitting(false);
    setResult(errors ? "未通过" : "通过");
  }

  function handleReset() {
    cancelPending();
    setResult("已重置");
  }

  function setStatus() {
    formRef.current?.setFields({
      name: { status: "danger", message: "模拟服务端用户名错误" },
      post: { status: "danger", message: "模拟服务端岗位错误" },
    });
    setResult("服务端错误已展示");
  }

  return (
    <section onSubmitCapture={beginSubmit}>
      <p>本地模拟异步校验：用户名只能是 admin，延迟 600ms，不访问外部接口。</p>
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
        <CFormItem field="name" label="用户名" htmlFor={`${demoId}-name`} rules={rules} feedback>
          <CInput
            id={`${demoId}-name`}
            value={form.name}
            placeholder="请输入 admin"
            onValueChange={name => setForm(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="post" label="岗位" htmlFor={`${demoId}-post`}>
          <CInput
            id={`${demoId}-post`}
            value={form.post}
            placeholder="请输入岗位"
            onValueChange={post => setForm(previous => ({ ...previous, post: post ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="isRead">
          <CCheckbox
            checked={form.isRead}
            onValueChange={checked => setForm(previous => ({ ...previous, isRead: checked === true }))}
          >
            已阅读说明
          </CCheckbox>
        </CFormItem>
        <CFormItem>
          <CSpace>
            <CButton htmlType="submit" status="primary" loading={submitting}>
              提交
            </CButton>
            <CButton htmlType="reset">重置</CButton>
            <CButton onClick={setStatus}>模拟服务端错误</CButton>
          </CSpace>
        </CFormItem>
      </CForm>
      <p role="status">
        提交结果：{result}；活动校验：{pendingCount}
      </p>
      <pre style={{ boxSizing: "border-box", width: "100%", maxHeight: 240, margin: 0, padding: 12, overflow: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere", borderRadius: 6, background: "var(--c-sys-color-surface-muted)", color: "var(--c-sys-color-content-secondary)", fontSize: 12, lineHeight: 1.6 }}>
        {JSON.stringify(form, null, 2)}
      </pre>
    </section>
  );
}
