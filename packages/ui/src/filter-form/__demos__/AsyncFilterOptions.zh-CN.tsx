import { useEffect, useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";


const categories = [{ label: "组件", value: "components" }, { label: "工具", value: "tools" }];
const tags = [{ label: "推荐", value: "featured" }, { label: "新品", value: "new" }];

export default function AsyncFilterOptions() {
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [result, setResult] = useState("尚未搜索");

  useEffect(() => {
    if (status !== "loading") return;
    const timer = setTimeout(() => setStatus("ready"), 350);
    return () => clearTimeout(timer);
  }, [status]);

  const ready = status === "ready";
  const fields: FilterFormField[] = [
    { field: "category", label: "分类", component: CSelect,
      props: { "aria-label": "分类", options: ready ? categories : [], disabled: !ready, clearable: true } },
    { field: "tags", label: "标签", component: CSelect,
      props: { "aria-label": "标签", options: ready ? tags : [], disabled: !ready, multiple: true, clearable: true } },
    { field: "name", label: "名称", component: CInput, props: { "aria-label": "名称", clearable: true } },
  ];

  function search() {
    const category = categories.find(option => option.value === draft.category)?.label;
    const selected = Array.isArray(draft.tags) ? draft.tags : [];
    const labels = tags.filter(option => selected.includes(option.value)).map(option => option.label);
    setResult([category, ...labels, String(draft.name ?? "").trim()].filter(Boolean).join(" · ") || "无筛选条件");
  }

  return <section>
    <button type="button" disabled={status !== "idle"} onClick={() => setStatus("loading")}>加载选项</button>
    <p role="status">{status === "loading" ? "正在加载选项" : ready ? "选项已加载" : ""}</p>
    <CFilterForm fields={fields} value={draft} onValueChange={setDraft} defaultCollapsed={false}
      cols={{ xs: 1, md: 3 }} collapsible={false}
      actions={<button type="button" onClick={search}>查询</button>} />
    <output aria-label="查询条件">{result}</output>
  </section>;
}
