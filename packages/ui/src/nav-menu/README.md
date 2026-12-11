# NavMenu

[API 参考](./API.zh-CN.md)

用 options 描述多级菜单，为每个条目设置稳定的 key。通过 value 和 onValueChange 同步选中的页面。

横向菜单用左右方向键在顶层条目间移动。按下方向键进入子菜单后，用上下方向键移动。按 Esc 关闭子菜单，并将焦点还给打开它的条目。

```tsx
import { useState } from "react";
import type { NavMenuKey } from "@cedar-design/ui-react/nav-menu";

const pages = [
  { key: "messages", label: "消息", children: [
    { key: "inbox", label: "收件箱" },
    { key: "archive", label: "归档" },
  ] },
  { key: "settings", label: "设置" },
];
const titles = new Map(pages.flatMap(page => page.children ?? [page]).map(page => [page.key, page.label]));

export default function WorkspaceNavigation() {
  const [selected, setSelected] = useState<NavMenuKey>("inbox");
  return <section>
    <CNavMenu aria-label="工作区" options={pages} value={selected} onValueChange={setSelected}/>
    <output>当前页面 · {titles.get(String(selected))}</output>
  </section>;
}
```
