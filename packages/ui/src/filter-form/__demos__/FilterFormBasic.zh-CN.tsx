import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const initialFilter = () => ({
  region: undefined,
  status: undefined,
  keyword: "",
  timeRange: undefined,
});

const options = {
  status: [
    { label: "待处理", value: "pending" },
    { label: "进行中", value: "doing" },
    { label: "已完成", value: "done" },
  ],
  owner: [
    { label: "张三", value: "zhang" },
    { label: "李四", value: "li" },
  ],
};

const rules = {
  keyword: [{ maxLength: 50, message: "最多 50 个字符" }],
};

const fields: FilterFormField[] = [
  {
    component: CCascader,
    field: "region",
    label: "地区",
    props: {
      clearable: true,
      placeholder: "请选择地区",
      pathMode: true,
      variant: "outline",
      options: [
        {
          value: "beijing",
          label: "北京",
          children: [
            { value: "chaoyang", label: "朝阳" },
            { value: "haidian", label: "海淀" },
          ],
        },
        {
          value: "shanghai",
          label: "上海",
          children: [{ value: "huangpu", label: "黄浦" }],
        },
      ],
    },
  },
  {
    component: CSelect,
    field: "status",
    label: "状态",
    props: { variant: "outline", clearable: true, placeholder: "全部", options: options.status },
  },
  {
    component: CSelect,
    field: "owner",
    label: "负责人",
    props: { variant: "outline", clearable: true, placeholder: "全部", options: options.owner },
  },
  {
    component: CInput,
    field: "keyword",
    label: "关键词",
    autoEmitChange: false,
    props: { variant: "outline", clearable: true, placeholder: "回车或失焦触发" },
  },
  {
    component: CDateRange,
    field: "timeRange",
    label: "时间范围",
    gridItemProps: { span: 2 },
    props: { variant: "outline", valueFormat: "timestamp", clearable: true, showTime: true },
  },
];

export default function FilterFormBasic() {
  const [collapsed, setCollapsed] = useState(true);
  const [result, setResult] = useState("尚未搜索");
  const [filter, setFilter] = useState<Record<string, unknown>>(initialFilter);

  function search() {
    setResult(`搜索条件：${JSON.stringify(filter)}`);
  }

  function reset() {
    setResult("已重置");
    setFilter(initialFilter());
  }

  return (
    <CConfigProvider locale={cedarZhCN}>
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
              重置
            </CButton>
            <CButton status="primary" elevation={false} onClick={search}>
              搜索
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
