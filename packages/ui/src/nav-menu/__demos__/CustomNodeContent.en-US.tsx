import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  {
    key: "workspace",
    type: "group",
    label: "Workspace",
    children: [
      { key: "inbox", label: "Inbox" },
      { key: "docs", label: "Documentation", icon: <span>Doc</span> },
    ],
  },
  { type: "divider" },
  { key: "settings", label: "Settings" },
];

export default function CustomNodeContent() {
  return (
    <div style={{ width: 240, maxWidth: "100%" }}>
      <CNavMenu
        aria-label="Custom node content navigation"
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
