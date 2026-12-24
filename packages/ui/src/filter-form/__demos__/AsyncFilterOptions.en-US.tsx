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
  const [result, setResult] = useState("No search yet");

  useEffect(() => {
    const timer = setTimeout(() => {
      setOptions({
        category: [
          { label: "Component", value: "component" },
          { label: "Tools", value: "tool" },
        ],
        tag: [
          { label: "Recommended", value: "hot" },
          { label: "New products", value: "new" },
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
        label: "Category",
        props: { clearable: true, placeholder: "Please select", options: options.category },
      },
      {
        component: CSelect,
        field: "tag",
        label: "Label",
        props: { clearable: true, multiple: true, placeholder: "Please select", options: options.tag },
      },
      {
        component: CInput,
        field: "name",
        label: "Name",
        props: { clearable: true },
      },
    ],
    [options],
  );

  function search() {
    setResult(`Search criteria: ${JSON.stringify(filter)}`);
  }

  function reset() {
    setFilter(initialFilter());
  }

  return (
    <>
      <CSpace direction="column" style={{ width: "100%" }}>
        <CAlert>After loading options asynchronously, use useMemo to update field props.options.</CAlert>
        <CFilterForm
          value={filter}
          onValueChange={setFilter}
          fields={fields}
          collapsed={false}
          collapsible={false}
          actions={
            <CSpace>
              <CButton onClick={reset}>Reset</CButton>
              <CButton status="primary" onClick={search}>
                Search
              </CButton>
            </CSpace>
          }
        />
      </CSpace>
      <p role="status">{result}</p>
    </>
  );
}
