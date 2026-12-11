import { useState } from "react";
export default function DemoParcelNumbersDemo() {
  const [value, setValue] = useState("");
  return (
    <>
      <label htmlFor="feedback">反馈内容</label>
      <CTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        aria-label="反馈内容"
        rows={4}
        id="feedback"
        name="feedback"
        autoComplete="off"
        aria-describedby="feedback-help"
      />
      <p id="feedback-help">请勿填写密码或其他敏感信息。</p>
    </>
  );
}
