import { useState } from "react";
import { base64ToString, stringToBase64 } from "@cedar-design/ui-react/utils";

export default function Base64Example() {
  const [text, setText] = useState("港口");
  const encoded = stringToBase64(text);
  return <section>
    <label>原文 <input value={text} onChange={event => setText(event.target.value)} /></label>
    <p>编码 <output>{encoded}</output></p>
    <p>解码 <output>{base64ToString(encoded)}</output></p>
  </section>;
}
