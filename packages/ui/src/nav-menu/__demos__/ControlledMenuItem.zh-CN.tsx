import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "不限" },
  { key: "design", label: "设计" },
  { key: "disabled", label: "禁用选项", disabled: true },
];

export default function ControlledMenuItem() {
  const [accepted, setAccepted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<NavMenuKey | null>(null);

  function updateOpen(next: boolean) {
    if (accepted) setOpen(next);
  }

  function updateValue(next: NavMenuKey | null) {
    if (accepted) setValue(next);
  }

  return (
    <>
      <CButton onClick={() => setAccepted((prev) => !prev)}>
        {accepted ? "当前接受更新，点击拒绝" : "当前拒绝更新，点击接受"}
      </CButton>
      <CNavMenu aria-label="受控入口菜单">
        <CNavMenuItem
          open={open}
          value={value}
          options={options}
          label="受控筛选"
          onOpenChange={updateOpen}
          onValueChange={updateValue}
        />
        <CNavMenuItem label="禁用入口" disabled options={options} />
      </CNavMenu>
      <p>
        选中：{value ?? "未选择"}；展开：{String(open)}
      </p>
    </>
  );
}
