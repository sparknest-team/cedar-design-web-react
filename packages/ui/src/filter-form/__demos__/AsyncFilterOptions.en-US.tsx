import { useEffect, useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const categories = [{ label: "Components", value: "components" }, { label: "Tools", value: "tools" }];
const tags = [{ label: "Featured", value: "featured" }, { label: "New", value: "new" }];

export default function AsyncFilterOptions() {
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [result, setResult] = useState("No search yet");

  useEffect(() => {
    if (status !== "loading") return;
    const timer = setTimeout(() => setStatus("ready"), 350);
    return () => clearTimeout(timer);
  }, [status]);

  const ready = status === "ready";
  const fields: FilterFormField[] = [
    { field: "category", label: "Category", component: CSelect,
      props: { "aria-label": "Category", options: ready ? categories : [], disabled: !ready, clearable: true } },
    { field: "tags", label: "Tag", component: CSelect,
      props: { "aria-label": "Tag", options: ready ? tags : [], disabled: !ready, multiple: true, clearable: true } },
    { field: "name", label: "Name", component: CInput, props: { "aria-label": "Name", clearable: true } },
  ];

  function search() {
    const category = categories.find(option => option.value === draft.category)?.label;
    const selected = Array.isArray(draft.tags) ? draft.tags : [];
    const labels = tags.filter(option => selected.includes(option.value)).map(option => option.label);
    setResult([category, ...labels, String(draft.name ?? "").trim()].filter(Boolean).join(" · ") || "No filters");
  }

  return <CConfigProvider locale={cedarEnUS}><section>
    <button type="button" disabled={status !== "idle"} onClick={() => setStatus("loading")}>Load options</button>
    <p role="status">{status === "loading" ? "Loading options" : ready ? "Options loaded" : ""}</p>
    <CFilterForm fields={fields} value={draft} onValueChange={setDraft} defaultCollapsed={false}
      cols={{ xs: 1, md: 3 }} collapsible={false}
      actions={<button type="button" onClick={search}>Search</button>} />
    <output aria-label="Search criteria">{result}</output>
  </section></CConfigProvider>;
}
