import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const categories: NavMenuOption[] = [
  { key: "design", label: "Design resources" },
  { key: "development", label: "Developer tools" },
  { key: "document", label: "Documentation" },
];

const regions: NavMenuOption[] = [
  { key: "east", label: "East China" },
  { key: "south", label: "South China" },
  { key: "north", label: "North China" },
];

export default function ItemLabelIndependent() {
  const [category, setCategory] = useState<NavMenuKey | null>("design");
  const [region, setRegion] = useState<NavMenuKey | null>("east");

  const categoryLabel = String(categories.find((option) => option.key === category)?.label ?? "Not selected");
  const regionLabel = String(regions.find((option) => option.key === region)?.label ?? "Not selected");

  return (
    <div style={{ display: "grid", gap: 16, minHeight: 180 }}>
      <CNavMenu aria-label="Independent active filter triggers" mode="horizontal">
        <CNavMenuItem
          value={category}
          onValueChange={setCategory}
          label="Select category"
          options={categories}
        />
        <CNavMenuItem
          value={region}
          onValueChange={setRegion}
          label="Select region"
          options={regions}
        />
      </CNavMenu>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }} aria-live="polite">
        <p style={{ margin: 0 }}>
          <strong>Category: </strong>
          {categoryLabel}
        </p>
        <p style={{ margin: 0 }}>
          <strong>Region: </strong>
          {regionLabel}
        </p>
      </div>

      <CSpace>
        <CButton disabled={category === null} onClick={() => setCategory(null)}>
          Clear category
        </CButton>
        <CButton disabled={region === null} onClick={() => setRegion(null)}>
          Clear region
        </CButton>
      </CSpace>

      <p style={{ margin: 0, color: "var(--c-sys-color-content-tertiary)" }}>
        Without a name prop, each Item updates its title and highlight independently while opening only one panel at a time.
      </p>
    </div>
  );
}
