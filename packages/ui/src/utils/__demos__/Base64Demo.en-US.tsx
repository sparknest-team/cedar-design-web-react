import { useState } from "react";
import { base64ToString, stringToBase64 } from "@cedar-design/ui-react/utils";

export default function Base64Example() {
  const [text, setText] = useState("Harbor");
  const encoded = stringToBase64(text);
  return <section>
    <label>Source text <input value={text} onChange={event => setText(event.target.value)} /></label>
    <p>Encoded <output>{encoded}</output></p>
    <p>Decoded <output>{base64ToString(encoded)}</output></p>
  </section>;
}
