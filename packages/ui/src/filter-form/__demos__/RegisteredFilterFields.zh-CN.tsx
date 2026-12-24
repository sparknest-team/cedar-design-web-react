import { useState } from "react";
import type { FilterFormField, FilterFormFieldMap } from "@cedar-design/ui-react/filter-form";

const fieldMap: FilterFormFieldMap = {
  input: CInput,
  select: { component: CSelect, defaultProps: { clearable: true, placeholder: "全部" } },
};

const fields: FilterFormField[] = [
  { field: "keyword", label: "关键词", component: "input", props: { clearable: true } },
  {
    field: "status",
    label: "状态",
    component: "select",
    props: {
      options: [
        { label: "启用", value: "enabled" },
        { label: "停用", value: "disabled" },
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
