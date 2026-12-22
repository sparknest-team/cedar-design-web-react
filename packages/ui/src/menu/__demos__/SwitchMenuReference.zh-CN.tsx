import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLElement | null>(null);
  const [second, setSecond] = useState<HTMLElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <CButton size="sm" ref={setFirst}>本月报表</CButton>
      <CButton size="sm" ref={setSecond}>历史报表</CButton>
      <CCheckbox checked={archived} onValueChange={checked => setArchived(checked === true)}>
        将菜单绑定到历史报表
      </CCheckbox>
      <CMenu reference={(archived ? second : first) ?? undefined} options={actions} />
    </div>
  );
}
