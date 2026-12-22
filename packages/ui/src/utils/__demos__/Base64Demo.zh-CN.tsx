import { useState } from "react";
import { base64ToString, stringToBase64 } from "@cedar-design/ui-react/utils";

export default function Base64Example() {
  const [text, setText] = useState("港口");
  const encoded = stringToBase64(text);
  return <section>
    <div style={{ display: "grid", gap: 4, maxWidth: 280 }}>
      <span>原文</span>
      <CInput aria-label="原文" value={text} onValueChange={next => setText(next ?? "")} />
    </div>
    <p>编码 <output>{encoded}</output></p>
    <p>解码 <output>{base64ToString(encoded)}</output></p>
  </section>;
}
