import { useEffect, useRef, useState } from "react";

export default function SelectRemoteResults() {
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
      <div>Show selections after search options</div>
      <CSelect
        options={options}
        style={{ width: 320 }}
        loading={loading}
        placeholder="Please select ..."
        aria-label="Search remote options"
        multiple
        onSearch={search}
        filterOption={false}
      />
      <div>Hide selections after search options</div>
      <CSelect
        options={options}
        style={{ width: 320 }}
        loading={loading}
        placeholder="Please select ..."
        aria-label="Hide additional options"
        multiple
        onSearch={search}
        filterOption={false}
        showExtraOptions={false}
      />
    </CSpace>
  );
}
