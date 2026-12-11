import { useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const fields: FilterFormField[] = [
  { field: "region", label: "地区", component: CCascader, props: {
    pathMode: true, clearable: true, placeholder: "请选择地区",
    options: [
      { value: "beijing", label: "北京", children: [{ value: "chaoyang", label: "朝阳" }, { value: "haidian", label: "海淀" }] },
      { value: "shanghai", label: "上海", children: [{ value: "huangpu", label: "黄浦" }] },
    ],
  } },
  { field: "status", label: "状态", component: CSelect, props: { clearable: true, placeholder: "全部",
    options: [{ value: "pending", label: "待处理" }, { value: "doing", label: "进行中" }, { value: "done", label: "已完成" }] } },
  { field: "owner", label: "负责人", component: CSelect, props: { clearable: true, placeholder: "全部",
    options: [{ value: "zhang", label: "张三" }, { value: "li", label: "李四" }] } },
  { field: "keyword", label: "关键词", component: CInput, autoEmitChange: false,
    props: { clearable: true, placeholder: "关键词" } },
  { field: "timeRange", label: "时间范围", component: CDateRange, gridItemProps: { span: 2 },
    props: { valueFormat: "timestamp", clearable: true, showTime: true } },
];

export default function ProjectFilters() {
  const [filters, setFilters] = useState<Record<string, unknown>>({ keyword: "" });
  const [result, setResult] = useState("尚未搜索");
  return <CConfigProvider locale={cedarZhCN}><section>
    <CFilterForm fields={fields} value={filters} onValueChange={setFilters}
      rules={{ keyword: [{ maxLength: 50, message: "最多 50 个字符" }] }}
      actions={<>
        <CButton variant="outline" onClick={() => { setFilters({ keyword: "" }); setResult("已重置"); }}>重置</CButton>
        <CButton status="primary" onClick={() => setResult("搜索条件 " + JSON.stringify(filters))}>搜索</CButton>
      </>} />
    <pre>{JSON.stringify(filters, null, 2)}</pre>
    <output aria-live="polite">{result}</output>
  </section></CConfigProvider>;
}
