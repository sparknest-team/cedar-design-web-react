import { useState } from "react";

const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function PlainTeamMention() {
  const [value, setValue] = useState<string | null>("");
  const [text, setText] = useState<string | null>("");
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CMention
        value={value}
        onChange={setValue}
        options={options}
        placeholder="输入 @ 提及内容"
        aria-label="单行提及"
      />
      <CMention
        value={text}
        onChange={setText}
        options={options}
        type="textarea"
        placeholder="输入 @ 提及内容"
        aria-label="多行提及"
      />
    </CSpace>
  );
}
