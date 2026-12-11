import { useState } from "react";
export default function DemoTextareaLengthModes() {
  const [limited, setLimited] = useState("");
  const [errorOnly, setErrorOnly] = useState("超过长度的内容会保留");
  return (
    <CSpace direction="column" size="lg" block>
      <p>
        长度按 UTF-16 码元计算；试着输入 123456789😀Z，默认截断保留
        123456789，不拆开 emoji。
      </p>
      <CTextarea
        value={limited}
        onValueChange={(next) => setLimited(next ?? "")}
        placeholder="超过 10 个字符会截断"
        maxLength={10}
        clearable
        showWordLimit
      />
      <CTextarea
        value={errorOnly}
        onValueChange={(next) => setErrorOnly(next ?? "")}
        placeholder="超过 10 个字符后保留内容并显示错误"
        maxLength={{ length: 10, errorOnly: true }}
        clearable
        showWordLimit
      />
    </CSpace>
  );
}
