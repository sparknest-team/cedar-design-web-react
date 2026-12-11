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

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function NavigationSizing() {
  return (
    <div>
      {sizes.map((size) => (
        <div key={size} style={{ marginBottom: 16 }}>
          <p>Size: {size}</p>
          <CNavMenu
            aria-label={`Horizontal navigation (${size})`}
            options={options}
            size={size}
            mode="horizontal"
          />
        </div>
      ))}
    </div>
  );
}
