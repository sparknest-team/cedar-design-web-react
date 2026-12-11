import { useEffect, useRef, useState } from "react";
const cities = [
  "Beijing",
  "Shanghai",
  "Guangzhou",
  { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen",
  "Chengdu",
  "Wuhan",
];
export default function SelectFilterableCities() {
  const [options, setOptions] = useState(["Option1", "Option2", "Option3"]);
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function search(query: string) {
    clearTimeout(timer.current);
    if (!query) {
      setLoading(false);
      setOptions([]);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(() => {
      setOptions([query + "-Option1", query + "-Option2", query + "-Option3"]);
      setLoading(false);
    }, 2000);
  }
  return (
    <CSpace direction="column" size="lg">
      <CSelect
        options={cities}
        filterable
        style={{ width: 320 }}
        placeholder="Please select ..."
        aria-label="Search cities"
      />
      <CSelect
        options={cities}
        filterable={{ retainInputValue: true }}
        style={{ width: 320 }}
        placeholder="Please select ..."
        aria-label="Keep the city search text"
      />
      <CSelect
        options={options}
        style={{ width: 320 }}
        loading={loading}
        placeholder="Please select ..."
        aria-label="Search remote options"
        multiple
        onSearch={search}
      />
    </CSpace>
  );
}
