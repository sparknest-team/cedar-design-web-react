import { useState } from "react";
import { base64ToString, stringToBase64 } from "@cedar-design/ui-react/utils";

export default function Base64Example() {
  const [text, setText] = useState("Harbor");
  const encoded = stringToBase64(text);
  return <section>
    <div style={{ display: "grid", gap: 4, maxWidth: 280 }}>
      <span>Source text</span>
      <CInput aria-label="Source text" value={text} onValueChange={next => setText(next ?? "")} />
    </div>
    <p>Encoded <output>{encoded}</output></p>
    <p>Decoded <output>{base64ToString(encoded)}</output></p>
  </section>;
}
