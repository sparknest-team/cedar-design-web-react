import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const categories: NavMenuOption[] = [
  { key: "all", label: "All categories" },
  { key: "design", label: "Design resources" },
  { key: "development", label: "Developer tools" },
];

const regions: NavMenuOption[] = [
  { key: "all", label: "All regions" },
  { key: "east", label: "East China" },
  { key: "south", label: "South China" },
  { key: "north", label: "North China" },
];

export default function NavMenuItemDemo() {
  const [category, setCategory] = useState<NavMenuKey | null>(null);
  const [region, setRegion] = useState<NavMenuKey | null>(null);
  const [keyword, setKeyword] = useState("");
  const [appliedKeyword, setAppliedKeyword] = useState("");

  const categoryLabel = String(categories.find((item) => item.key === category)?.label ?? "Not selected");
  const regionLabel = String(regions.find((item) => item.key === region)?.label ?? "Not selected");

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
      <CNavMenu mode="horizontal" aria-label="Horizontal filter bar">
        <CNavMenuItem
          value={category}
          onValueChange={setCategory}
          label="Category"
          options={categories}
        />
        <CNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="Region"
          options={regions}
          optionsMode="horizontal"
          popupLayout="full-width"
        />
        <CNavMenuItem
          label="More filters"
          highlight={Boolean(appliedKeyword)}
          popupLayout="full"
          hideOnSelect={false}
          content={({ close }) => (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
                <CSpace direction="column" style={{ width: "100%" }}>
                  <strong>Filter by keyword</strong>
                  <CInput
                    value={keyword}
                    onValueChange={(next) => setKeyword(next ?? "")}
                    placeholder="Enter resource name"
                    aria-label="Resource name"
                  />
                </CSpace>
              </div>
              <CSpace>
                <CButton onClick={() => resetFilters(close)}>Reset</CButton>
                <CButton onClick={() => applyFilters(close)}>Apply</CButton>
              </CSpace>
            </div>
          )}
        />
      </CNavMenu>
      <p aria-live="polite">
        Category: {categoryLabel}; Region: {regionLabel}; Keyword: {appliedKeyword || "Any"}
      </p>
    </div>
  );
}
