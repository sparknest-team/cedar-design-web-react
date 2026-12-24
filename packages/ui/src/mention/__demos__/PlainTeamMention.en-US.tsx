import { useState } from "react";

const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function PlainTeamMention() {
  const [value, setValue] = useState<string | null>("");
  const [text, setText] = useState<string | null>("");
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CMention
        value={value}
        onValueChange={setValue}
        options={options}
        placeholder="Enter something"
        aria-label="Single-line mention"
      />
      <CMention
        value={text}
        onValueChange={setText}
        options={options}
        type="textarea"
        placeholder="Enter something"
        aria-label="Multiline mention"
      />
    </CSpace>
  );
}
