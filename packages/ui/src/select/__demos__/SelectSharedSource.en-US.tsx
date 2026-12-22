import { useState, useEffect } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
async function loadPeople() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [
    { value: "mengshuai", label: "Shuai Meng" },
    { value: "wujiaming", label: "Jiaming Wu" },
  ];
}
export default function SelectSharedSource() {
  const [value, setValue] = useState<DemoSelectValue>("mengshuai");
  const [options, setOptions] = useState<{ value: string; label: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let current = true;
    loadPeople()
      .then(
        (data) => {
          if (current) setOptions(data);
        },
        () => {
          if (current) setError(true);
        },
      )
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
  }, [revision]);
  function reload() {
    setLoading(true);
    setError(false);
    setRevision((current) => current + 1);
  }
  return (
    <CSpace direction="column">
      <CSelect
        value={value}
        onValueChange={setValue}
        options={options}
        loading={loading}
        filterable
        aria-label="Select a person"
      />
      {error && <p role="alert">Could not load. Try again.</p>}
      <CButton onClick={reload}>Reload</CButton>
    </CSpace>
  );
}
