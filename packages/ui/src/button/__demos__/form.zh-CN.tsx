import { useState } from "react";

export default function ButtonForm() {
  const [value, setValue] = useState("可编辑");
  const [submissions, setSubmissions] = useState(0);
  const [event, setEvent] = useState("使用 Tab 或 Enter");

  return (
    <>
      <CForm
        onSubmit={() => setSubmissions((n) => n + 1)}
        onReset={() => setValue("可编辑")}
        style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
      >
        <CInput
          value={value}
          onValueChange={(next) => setValue(next ?? "")}
          aria-label="示例输入框"
          placeholder="示例输入框"
          style={{ width: "100%", maxWidth: 280 }}
        />
        <CButton htmlType="submit">提交</CButton>
        <CButton htmlType="reset">重置</CButton>
        <CButton focusable={false}>跳过 Tab</CButton>
        <CButton
          onFocus={() => setEvent("focus")}
          onBlur={() => setEvent("blur")}
          onClick={() => setEvent("click")}
        >
          事件目标
        </CButton>
      </CForm>
      <p aria-live="polite">
        提交次数：{submissions}; {event}
      </p>
    </>
  );
}
