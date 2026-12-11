import { useState } from "react";
import type { FilterFormField, FilterFormFieldMap } from "@cedar-design/ui-react/filter-form";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const options = [
  { label: "Enabled", value: "enabled" },
  { label: "Disabled", value: "disabled" },
];
const fieldMap: FilterFormFieldMap = {
  text: { component: CInput, defaultProps: { clearable: true, placeholder: "Enter a keyword" } },
  choice: { component: CSelect, defaultProps: { clearable: true, placeholder: "Any status" } },
};
const fields: FilterFormField[] = [
  { field: "keyword", label: "Keyword", component: "text",
    props: { "aria-label": "Keyword", placeholder: "Quick lookup" } },
  { field: "status", label: "Account status", component: "choice",
    props: { "aria-label": "Account status", options } },
];

export default function RegisteredFilterFields() {
  const [filters, setFilters] = useState<Record<string, unknown>>({});
  const status = options.find(option => option.value === filters.status)?.label ?? "Any status";

  return <CConfigProvider locale={cedarEnUS}><section>
    <CFilterForm fields={fields} fieldMap={fieldMap} value={filters} onValueChange={setFilters}
      cols={{ xs: 1, md: 2 }} collapsible={false} />
    <output aria-label="Current status">{status}</output>
  </section></CConfigProvider>;
}
