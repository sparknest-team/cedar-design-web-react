import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const fields: FilterFormField[] = [
  { field: "region", label: "Region", component: CCascader, props: {
    pathMode: true, clearable: true, placeholder: "Select a region",
    options: [
      { value: "beijing", label: "Beijing", children: [{ value: "chaoyang", label: "Chaoyang" }, { value: "haidian", label: "Haidian" }] },
      { value: "shanghai", label: "Shanghai", children: [{ value: "huangpu", label: "Huangpu" }] },
    ],
  } },
  { field: "status", label: "Status", component: CSelect, props: { clearable: true, placeholder: "Any",
    options: [{ value: "pending", label: "Pending" }, { value: "doing", label: "In progress" }, { value: "done", label: "Completed" }] } },
  { field: "owner", label: "Owner", component: CSelect, props: { clearable: true, placeholder: "Any",
    options: [{ value: "zhang", label: "Zhang" }, { value: "li", label: "Li" }] } },
  { field: "keyword", label: "Keyword", component: CInput, autoEmitChange: false,
    props: { clearable: true, placeholder: "Keyword" } },
  { field: "timeRange", label: "Time range", component: CDateRange, gridItemProps: { span: 2 },
    props: { valueFormat: "timestamp", clearable: true, showTime: true } },
];

export default function ProjectFilters() {
  const [filters, setFilters] = useState<Record<string, unknown>>({ keyword: "" });
  const [result, setResult] = useState("No search yet");
  return <CConfigProvider locale={cedarEnUS}><section>
    <CFilterForm fields={fields} value={filters} onValueChange={setFilters}
      rules={{ keyword: [{ maxLength: 50, message: "Use up to 50 characters" }] }}
      actions={<>
        <CButton variant="outline" onClick={() => { setFilters({ keyword: "" }); setResult("Filters reset"); }}>Reset</CButton>
        <CButton status="primary" onClick={() => setResult("Search filters " + JSON.stringify(filters))}>Search</CButton>
      </>} />
    <pre>{JSON.stringify(filters, null, 2)}</pre>
    <output aria-live="polite">{result}</output>
  </section></CConfigProvider>;
}
