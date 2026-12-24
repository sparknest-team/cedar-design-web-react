import type { MenuOptionData } from "@cedar-design/ui-react/menu";

const groupOptions: MenuOptionData[] = [
  {
    type: "group",
    label: "File actions",
    children: [
      { label: "Create", value: "new" },
      { label: "Open", value: "open" },
    ],
  },
  {
    type: "group",
    label: "Edit actions",
    children: [
      { label: "Copy", value: "copy" },
      { label: "Paste", value: "paste" },
    ],
  },
];

const submenuOptions: MenuOptionData[] = [
  { label: "Home", value: "home" },
  {
    label: "Product",
    children: [
      { label: "Product overview", value: "overview" },
      {
        label: "Solutions",
        children: [
          { label: "Enterprise", value: "enterprise" },
          { label: "Team plan", value: "team" },
        ],
      },
    ],
  },
  { label: "About us", value: "about" },
];

const icon = (text: string) => <span aria-hidden="true">{text}</span>;

const contentOptions: MenuOptionData[] = [
  { label: "Edit", value: "edit", icon: icon("✎"), extra: "⌘ E" },
  {
    label: ({ active }) => <strong>{active ? "Selected Copy" : "Copy"}</strong>,
    value: "copy",
    icon: icon("⧉"),
    extra: "⌘ C",
  },
  {
    label: "Remove",
    value: "delete",
    icon: icon("⌫"),
    extra: "⌫",
    disabled: true,
  },
];

const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function FileActionGroups() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="group" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={headingStyle}>Group</h4>
        <CMenu options={groupOptions}>
          <CButton>Group</CButton>
        </CMenu>
      </section>

      <section data-comparison-scene="submenu" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={headingStyle}>Submenu</h4>
        <CMenu options={submenuOptions}>
          <CButton>Submenu</CButton>
        </CMenu>
      </section>

      <section data-comparison-scene="option-content" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={headingStyle}>Option content</h4>
        <CMenu options={contentOptions}>
          <CButton>Option content</CButton>
        </CMenu>
      </section>
    </div>
  );
}
