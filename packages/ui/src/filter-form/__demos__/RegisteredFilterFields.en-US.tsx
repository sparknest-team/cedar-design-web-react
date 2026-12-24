import { useState } from "react";
import type { FilterFormField, FilterFormFieldMap } from "@cedar-design/ui-react/filter-form";

const fieldMap: FilterFormFieldMap = {
  input: CInput,
  select: { component: CSelect, defaultProps: { clearable: true, placeholder: "All" } },
};

const fields: FilterFormField[] = [
  { field: "keyword", label: "Keyword", component: "input", props: { clearable: true } },
  {
    field: "status",
    label: "Status",
    component: "select",
    props: {
      options: [
        { label: "Active", value: "enabled" },
        { label: "Inactive", value: "disabled" },
      ],
    },
  },
];

export default function RegisteredFilterFields() {
  const [filter, setFilter] = useState<Record<string, unknown>>({ keyword: "", status: undefined });

  return (
    <>
      <CFilterForm
        value={filter}
        onValueChange={setFilter}
        fields={fields}
        fieldMap={fieldMap}
        collapsible={false}
      />
      <pre>{JSON.stringify(filter, null, 2)}</pre>
    </>
  );
}
