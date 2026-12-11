import { useState } from "react";
import type { FilterFormField, FilterFormFieldMap } from "@cedar-design/ui-react/filter-form";


const options = [
  { label: "启用", value: "enabled" },
  { label: "停用", value: "disabled" },
];
const fieldMap: FilterFormFieldMap = {
  text: { component: CInput, defaultProps: { clearable: true, placeholder: "请输入关键词" } },
  choice: { component: CSelect, defaultProps: { clearable: true, placeholder: "不限状态" } },
};
const fields: FilterFormField[] = [
  { field: "keyword", label: "关键词", component: "text",
    props: { "aria-label": "关键词", placeholder: "快速查找" } },
  { field: "status", label: "账户状态", component: "choice",
    props: { "aria-label": "账户状态", options } },
];

export default function RegisteredFilterFields() {
  const [filters, setFilters] = useState<Record<string, unknown>>({});
  const status = options.find(option => option.value === filters.status)?.label ?? "不限状态";

  return <section>
    <CFilterForm fields={fields} fieldMap={fieldMap} value={filters} onValueChange={setFilters}
      cols={{ xs: 1, md: 2 }} collapsible={false} />
    <output aria-label="当前状态">{status}</output>
  </section>;
}
