import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const categories: NavMenuOption[] = [
  { key: "all", label: "全部分类" },
  { key: "design", label: "设计资源" },
  { key: "development", label: "开发工具" },
];

const regions: NavMenuOption[] = [
  { key: "all", label: "全部地区" },
  { key: "east", label: "华东" },
  { key: "south", label: "华南" },
  { key: "north", label: "华北" },
];

export default function NavMenuItemDemo() {
  const [category, setCategory] = useState<NavMenuKey | null>(null);
  const [region, setRegion] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const categoryLabel = String(categories.find((item) => item.key === category)?.label ?? "未选择");
  const regionLabel = String(regions.find((item) => item.key === region)?.label ?? "未选择");

  function resetFilters(close: () => void) {
    setKeyword("");
    setAppliedKeyword("");
    close();
  }

  function applyFilters(close: () => void) {
    setAppliedKeyword(keyword.trim());
    close();
  }

  return (
    <div>
      <CNavMenu mode="horizontal" aria-label="横向筛选栏">
        <CNavMenuItem
          value={category}
          onValueChange={setCategory}
          label="分类"
          options={categories}
        />
        <CNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="地区"
          options={regions}
          optionsMode="horizontal"
          popupLayout="full-width"
        />
        <CNavMenuItem
          label="更多筛选"
          highlight={Boolean(appliedKeyword)}
          popupLayout="full"
          hideOnSelect={false}
          content={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
                <CSpace direction="column" style={{ width: "100%" }}>
                  <strong>按关键词筛选</strong>
                  <CInput
                    value={keyword}
                    onValueChange={(next) => setKeyword(next ?? "")}
                    placeholder="输入资源名称"
                    aria-label="资源名称"
                  />
                </CSpace>
              </div>
              <CSpace>
                <CButton onClick={() => resetFilters(close)}>重置</CButton>
                <CButton onClick={() => applyFilters(close)}>应用</CButton>
              </CSpace>
            </div>
          )}
        />
      </CNavMenu>
      <p aria-live="polite">
        分类：{categoryLabel}；地区：{regionLabel}；关键词：{appliedKeyword || "不限"}
      </p>
    </div>
  );
}
