# NavMenu

[API reference](./API.en-US.md)

Describe nested pages with options and give each entry a stable key. Use value and onValueChange to keep the selected page in sync.

In a horizontal menu, Left and Right move focus between top-level entries. Down enters a submenu, Up and Down move through its items, and Escape closes the submenu and returns focus to its trigger.

```tsx
import { useState } from "react";
import type { NavMenuKey } from "@cedar-design/ui-react/nav-menu";

const pages = [
  { key: "messages", label: "Messages", children: [
    { key: "inbox", label: "Inbox" },
    { key: "archive", label: "Archive" },
  ] },
  { key: "settings", label: "Settings" },
];
const titles = new Map(pages.flatMap(page => page.children ?? [page]).map(page => [page.key, page.label]));

export default function WorkspaceNavigation() {
  const [selected, setSelected] = useState<NavMenuKey>("inbox");
  return <section>
    <CNavMenu aria-label="Workspace" options={pages} value={selected} onValueChange={setSelected}/>
    <output>Current page · {titles.get(String(selected))}</output>
  </section>;
}
```
