import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Home", icon: <CIconApps /> },
  {
    key: "products",
    label: "Products and services",
    icon: <CIconApps />,
    children: [
      { key: "cloud", label: "Cloud server" },
      { key: "storage", label: "Object storage" },
      { key: "database", label: "Database", disabled: true },
      { key: "advanced", label: "Advanced service", children: [{ key: "compute", label: "Elastic compute" }] },
    ],
  },
  {
    key: "solutions",
    label: "Solutions",
    children: [
      { key: "enterprise", label: "Enterprise services" },
      { key: "retail", label: "Smart retail" },
    ],
  },
  { key: "about", label: "About us", extra: "New" },
];

export default function NavMenuOverflowDemo() {
  return (
    <div>
      <p style={{ marginTop: 0 }}>
        Resize the dashed container from its bottom-right corner to move items into More.
      </p>
      <div
        style={{
          width: 520,
          maxWidth: "100%",
          minWidth: 240,
          minHeight: 180,
          overflow: "auto",
          resize: "horizontal",
          borderRight: "1px dashed var(--c-sys-color-border-default)",
          borderBottom: "1px dashed var(--c-sys-color-border-default)",
        }}
      >
        <CNavMenu aria-label="Responsive horizontal navigation" options={options} mode="horizontal" />
      </div>
    </div>
  );
}
