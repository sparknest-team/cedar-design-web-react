import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const categories: NavMenuOption[] = [
  { key: "design", label: "设计资源" },
  { key: "development", label: "开发工具" },
  { key: "document", label: "文档资料" },
];

const regions: NavMenuOption[] = [
  { key: "east", label: "华东" },
  { key: "south", label: "华南" },
  { key: "north", label: "华北" },
];

export default function ItemLabelIndependent() {
  const [category, setCategory] = useState<NavMenuKey | null>("design");
  const [region, setRegion] = useState<NavMenuKey | null>("east");

  const categoryLabel = String(categories.find((option) => option.key === category)?.label ?? "未选择");
  const regionLabel = String(regions.find((option) => option.key === region)?.label ?? "未选择");

  return (
    <div style={{ display: "grid", gap: 16, minHeight: 180 }}>
      <CNavMenu aria-label="独立激活筛选入口" mode="horizontal">
        <CNavMenuItem
          value={category}
          onValueChange={setCategory}
          label="选择分类"
          options={categories}
        />
        <CNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="选择地区"
          options={regions}
        />
      </CNavMenu>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }} aria-live="polite">
        <p style={{ margin: 0 }}>
          <strong>分类：</strong>
          {categoryLabel}
        </p>
        <p style={{ margin: 0 }}>
          <strong>地区：</strong>
          {regionLabel}
        </p>
      </div>

      <CSpace>
        <CButton disabled={category === null} onClick={() => setCategory(null)}>
          清空分类
        </CButton>
        <CButton disabled={region === null} onClick={() => setRegion(null)}>
          清空地区
        </CButton>
      </CSpace>

      <p style={{ margin: 0, color: "var(--c-sys-color-content-tertiary)" }}>
        两个 Item 未设置 name，各自根据选中值更新标题和高亮，互不清除；面板仍互斥展开。
      </p>
    </div>
  );
}
