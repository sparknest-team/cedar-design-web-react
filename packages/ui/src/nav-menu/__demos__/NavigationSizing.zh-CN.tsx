import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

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

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function NavigationSizing() {
  return (
    <div>
      {sizes.map((size) => (
        <div key={size} style={{ marginBottom: 16 }}>
          <p>尺寸：{size}</p>
          <CNavMenu
            aria-label={`横向导航（${size}）`}
            options={options}
            size={size}
            mode="horizontal"
          />
        </div>
      ))}
    </div>
  );
}
