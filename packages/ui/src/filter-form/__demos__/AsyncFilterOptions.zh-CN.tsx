import { useEffect, useMemo, useState } from "react";
import type { FilterFormField } from "@cedar-design/ui-react/filter-form";

const initialFilter = () => ({
  category: undefined,
  tag: undefined,
  name: "",
});

export default function AsyncFilterOptions() {
  const [filter, setFilter] = useState<Record<string, unknown>>(initialFilter);
  const [options, setOptions] = useState<{
    category: Array<{ label: string; value: string }>;
    tag: Array<{ label: string; value: string }>;
  }>({
    category: [],
    tag: [],
  });
  const [result, setResult] = useState("尚未搜索");

  useEffect(() => {
    const timer = setTimeout(() => {
      setOptions({
        category: [
          { label: "组件", value: "component" },
          { label: "工具", value: "tool" },
        ],
        tag: [
          { label: "推荐", value: "hot" },
          { label: "新品", value: "new" },
        ],
      });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const fields = useMemo<FilterFormField[]>(
    () => [
      {
        component: CSelect,
        field: "category",
        label: "分类",
        props: { clearable: true, placeholder: "请选择", options: options.category },
      },
      {
        component: CSelect,
        field: "tag",
        label: "标签",
        props: { clearable: true, multiple: true, placeholder: "请选择", options: options.tag },
      },
      {
        component: CInput,
        field: "name",
        label: "名称",
        props: { clearable: true },
      },
    ],
    [options],
  );

  function search() {
    setResult(`搜索条件：${JSON.stringify(filter)}`);
  }

  function reset() {
    setFilter(initialFilter());
  }

  return (
    <>
      <CSpace direction="column" style={{ width: "100%" }}>
        <CAlert>异步加载选项后，通过 useMemo 更新字段的 props.options。</CAlert>
        <CFilterForm
          value={filter}
          onValueChange={setFilter}
          fields={fields}
          collapsed={false}
          collapsible={false}
          actions={
            <CSpace>
              <CButton onClick={reset}>重置</CButton>
              <CButton status="primary" onClick={search}>
                搜索
              </CButton>
            </CSpace>
          }
        />
      </CSpace>
      <p role="status">{result}</p>
    </>
  );
}
