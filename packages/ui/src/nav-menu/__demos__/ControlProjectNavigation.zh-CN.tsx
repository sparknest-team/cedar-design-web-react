import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "首页", icon: <CIconApps /> },
  {
    key: "products",
    label: "产品服务",
    icon: <CIconApps />,
    children: [
      { key: "cloud", label: "云服务器" },
      { key: "storage", label: "对象存储" },
      { key: "database", label: "数据库", disabled: true },
      { key: "advanced", label: "高级服务", children: [{ key: "compute", label: "弹性计算" }] },
    ],
  },
  {
    key: "solutions",
    label: "解决方案",
    children: [
      { key: "enterprise", label: "企业服务" },
      { key: "retail", label: "智慧零售" },
    ],
  },
  { key: "about", label: "关于我们", extra: "New" },
];

export default function ControlProjectNavigation() {
  const [selected, setSelected] = useState<NavMenuKey | null>(0);
  const [expanded, setExpanded] = useState<NavMenuKey[]>([]);
  const [acceptUpdates, setAcceptUpdates] = useState(true);
  const [lastRequest, setLastRequest] = useState("尚未操作");

  function select(key: NavMenuKey) {
    setLastRequest(`请求选择：${key}`);
    if (acceptUpdates) setSelected(key);
  }

  function expand(keys: NavMenuKey[]) {
    setLastRequest(`请求展开：${keys.join("、") || "无"}`);
    if (acceptUpdates) setExpanded(keys);
  }

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <CButton onClick={() => setAcceptUpdates((prev) => !prev)}>
        {acceptUpdates ? "当前接受更新，点击拒绝" : "当前拒绝更新，点击接受"}
      </CButton>
      <CNavMenu
        aria-label="受控导航菜单"
        options={options}
        value={selected}
        expandedKeys={expanded}
        onValueChange={select}
        onExpandedKeysChange={expand}
        style={{ width: 240, maxWidth: "100%" }}
      />
      <p aria-live="polite" style={{ margin: 0 }}>
        {lastRequest}；实际选中：{String(selected)}；实际展开：{expanded.join("、") || "无"}
      </p>
    </div>
  );
}
