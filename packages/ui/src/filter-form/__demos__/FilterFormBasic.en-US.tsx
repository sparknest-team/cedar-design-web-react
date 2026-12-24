import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const initialFilter = () => ({
  region: undefined,
  status: undefined,
  keyword: "",
  timeRange: undefined,
});

const options = {
  status: [
    { label: "Pending", value: "pending" },
    { label: "Active", value: "doing" },
    { label: "Completed", value: "done" },
  ],
  owner: [
    { label: "Alex Zhang", value: "zhang" },
    { label: "Sam Lee", value: "li" },
  ],
};

const rules = {
  keyword: [{ maxLength: 50, message: "At most 50 characters" }],
};

const fields: FilterFormField[] = [
  {
    component: CCascader,
    field: "region",
    label: "Region",
    props: {
      clearable: true,
      placeholder: "Select a region",
      pathMode: true,
      variant: "outline",
      options: [
        {
          value: "beijing",
          label: "Beijing",
          children: [
            { value: "chaoyang", label: "Chaoyang" },
            { value: "haidian", label: "Haidian" },
          ],
        },
        {
          value: "shanghai",
          label: "Shanghai",
          children: [{ value: "huangpu", label: "Huangpu" }],
        },
      ],
    },
  },
  {
    component: CSelect,
    field: "status",
    label: "Status",
    props: { variant: "outline", clearable: true, placeholder: "All", options: options.status },
  },
  {
    component: CSelect,
    field: "owner",
    label: "Owner",
    props: { variant: "outline", clearable: true, placeholder: "All", options: options.owner },
  },
  {
    component: CInput,
    field: "keyword",
    label: "Keyword",
    autoEmitChange: false,
    props: { variant: "outline", clearable: true, placeholder: "Enter or blur triggers" },
  },
  {
    component: CDateRange,
    field: "timeRange",
    label: "Time range",
    gridItemProps: { span: 2 },
    props: { variant: "outline", valueFormat: "timestamp", clearable: true, showTime: true },
  },
];

export default function FilterFormBasic() {
  const [collapsed, setCollapsed] = useState(true);
  const [result, setResult] = useState("No search yet");
  const [filter, setFilter] = useState<Record<string, unknown>>(initialFilter);

  function search() {
    setResult(`Search criteria: ${JSON.stringify(filter)}`);
  }

  function reset() {
    setResult("Reset");
    setFilter(initialFilter());
  }

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CFilterForm
        value={filter}
        onValueChange={setFilter}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        fields={fields}
        rules={rules}
        actions={
          <>
            <CButton variant="outline" elevation={false} onClick={reset}>
              Reset
            </CButton>
            <CButton status="primary" elevation={false} onClick={search}>
              Search
            </CButton>
          </>
        }
      />
      <pre
        style={{
          marginTop: 16,
          padding: "12px 16px",
          borderRadius: 4,
          background: "var(--c-sys-color-surface-muted)",
          color: "var(--c-sys-color-content-secondary)",
          fontSize: 12,
          lineHeight: 1.5,
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
        }}
      >
        {JSON.stringify(filter, null, 2)}
      </pre>
      <p role="status">{result}</p>
    </CConfigProvider>
  );
}
