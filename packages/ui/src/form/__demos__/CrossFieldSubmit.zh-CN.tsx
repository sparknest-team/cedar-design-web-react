import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormInstance, FormRule } from "@cedar-design/ui-react/form";

const sourceRules: FormRule[] = [{ required: true, message: "请输入源代码" }];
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
  const [result, setResult] = useState("尚未提交");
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
        callback("两次代码须相同且不能为空");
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
      setResult(errors ? "确认值未通过" : "确认值通过");
    }
  }

  return (
    <section>
      <p>仅使用本地合成代码。校验时确认值比较当前源代码；修改源代码不自动复验依赖字段。</p>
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
          setResult(errors ? "未通过" : "通过");
          setSnapshot(JSON.stringify(values));
        }}
        onReset={() => {
          cleanup();
          setResult("已重置");
          setSnapshot("");
        }}
      >
        <CFormItem
          field="source"
          label="源代码"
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
          label="确认代码"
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
          <CButton htmlType="submit">提交代码</CButton>
          <CButton onClick={() => void validateConfirmation()}>只校验确认值</CButton>
          <CButton htmlType="reset">重置代码</CButton>
        </CSpace>
      </CForm>
      <p role="status">结果：{result}；提交次数：{submissions}</p>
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
          暂停跨字段校验
        </CButton>
        <CButton htmlType="button" disabled={!pendingCount} onClick={complete}>
          返回跨字段结果
        </CButton>
      </CSpace>
      <p>等待：{pendingCount}</p>
      <pre style={outputStyle}>模型：{JSON.stringify(model)}</pre>
      <pre style={outputStyle}>上次提交值：{snapshot || "-"}</pre>
    </section>
  );
}
