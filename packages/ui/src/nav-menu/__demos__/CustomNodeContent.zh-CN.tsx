import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  {
    key: "workspace",
    type: "group",
    label: "工作空间",
    children: [
      { key: "inbox", label: "收件箱" },
      { key: "docs", label: "文档", icon: <span>文</span> },
    ],
  },
  { type: "divider" },
  { key: "settings", label: "设置" },
];

export default function CustomNodeContent() {
  return (
    <div style={{ width: 240, maxWidth: "100%" }}>
      <CNavMenu
        aria-label="自定义节点内容导航"
        options={options}
        defaultValue="inbox"
        renderLabel={({ option, active }) => (
          <strong style={{ fontWeight: active ? 700 : 400 }}>{String(option.label)}</strong>
        )}
        renderExtra={({ option }) => (option.key === "inbox" ? <CTag>3</CTag> : null)}
      />
    </div>
  );
}
