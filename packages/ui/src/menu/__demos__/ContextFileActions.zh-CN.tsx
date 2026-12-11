import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ContextFileActions() {
  const [last, setLast] = useState("");
  return (
    <div>
      <CMenu trigger="contextMenu" alignPoint options={actions}
        onSelect={(_, option) => setLast(String(option.label))}>
        <CButton>右键打开文件操作</CButton>
      </CMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
