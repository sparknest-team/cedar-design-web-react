import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

interface ValidationRequest {
  value: unknown;
  resolve: (result: true | string) => void;
}

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-sys-color-surface-muted)",
  color: "var(--c-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormAsyncRace() {
  const demoId = useId();
  const formRef = useRef<FormInstance>(null);
  const requests = useRef<ValidationRequest[]>([]);
  const lastRun = useRef(0);
  const [model, setModel] = useState({ name: "" });
  const [pending, setPending] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [checkedValue, setCheckedValue] = useState("");
  const [result, setResult] = useState("尚未校验");

  const rules = useMemo<FormRule[]>(() => [
    {
      validator: async (value, callback) => {
        const answer = await new Promise<true | string>(resolve => {
          requests.current.push({ value, resolve });
          setPending(requests.current.length);
        });
        callback(answer === true ? undefined : answer);
      },
    },
  ], []);

  useEffect(() => () => {
    lastRun.current++;
    requests.current.splice(0).forEach(request => request.resolve(true));
  }, []);

  async function validateScope(all: boolean) {
    const current = ++lastRun.current;
    setCheckedValue(model.name);
    setResult("校验中");
    const errors = await (all ? formRef.current?.validate() : formRef.current?.validateField("name"));
    if (current === lastRun.current) setResult(errors ? "未通过" : "通过");
  }

  function complete(latest: boolean) {
    const task = latest ? requests.current.pop() : requests.current.shift();
    if (!task) return;
    setPending(requests.current.length);
    task.resolve(task.value === "admin" ? true : "用户名必须是 admin");
  }

  return (
    <section aria-label="异步校验的返回顺序">
      <p>本地异步规则只接受 admin；手动返回最早或最新结果，不访问网络。</p>
      <CForm
        ref={formRef}
        model={model}
        disabled={disabled}
        readOnly={readOnly}
        onModelChange={next => setModel({ name: String(next.name ?? "") })}
      >
        {mounted && (
          <CFormItem field="name" label="用户名" htmlFor={demoId} rules={rules} validateTrigger={[]} feedback>
            <CInput
              id={demoId}
              value={model.name}
              placeholder="请输入 admin"
              onValueChange={name => setModel({ name: name ?? "" })}
            />
          </CFormItem>
        )}
      </CForm>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12 }}>
        <CCheckbox checked={disabled} onValueChange={checked => setDisabled(checked === true)}>
          禁用表单
        </CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={checked => setReadOnly(checked === true)}>
          只读表单
        </CCheckbox>
        <CCheckbox checked={mounted} onValueChange={checked => setMounted(checked === true)}>
          挂载异步字段
        </CCheckbox>
      </div>
      <CSpace wrap>
        <CButton disabled={!mounted} onClick={() => void validateScope(false)}>校验字段</CButton>
        <CButton disabled={!mounted} onClick={() => void validateScope(true)}>校验整表</CButton>
        <CButton disabled={!pending} onClick={() => complete(false)}>返回最早结果</CButton>
        <CButton disabled={!pending} onClick={() => complete(true)}>返回最新结果</CButton>
        <CButton
          disabled={!mounted}
          onClick={() => {
            lastRun.current++;
            formRef.current?.setFields({ name: { status: "danger", message: "模拟服务端拒绝" } });
            setResult("服务端错误");
          }}
        >
          写入服务端错误
        </CButton>
        <CButton
          onClick={() => {
            lastRun.current++;
            formRef.current?.clearValidate();
            setResult("已清空");
          }}
        >
          清空校验
        </CButton>
        <CButton
          onClick={() => {
            lastRun.current++;
            formRef.current?.resetFields();
            setCheckedValue("");
            setResult("已重置");
          }}
        >
          重置
        </CButton>
      </CSpace>
      <p role="status">校验结果：{result}；等待结果：{pending}</p>
      <p>本次校验值：{checkedValue || "空"}</p>
      <pre style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </section>
  );
}
