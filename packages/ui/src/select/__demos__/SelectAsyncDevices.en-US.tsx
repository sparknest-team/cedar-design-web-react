import { useState } from "react";
import type { SelectProps } from "@cedar-design/ui-react/select";

export default function SelectAsyncDevices() {
  const [value, setValue] = useState<SelectProps["value"]>([2]);
  const [options, setOptions] = useState<
    { id: number; name: string; disabled: boolean }[]
  >([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    setLoading(true);
    try {
      setOptions(
        await Promise.resolve(
          Array.from({ length: 200 }, (_, index) => ({
            id: index + 1,
            name: `Device ${index + 1}`,
            disabled: index === 3,
          })),
        ),
      );
    } finally {
      setLoading(false);
    }
  }
  return (
    <CSpace direction="column" size={16}>
      <CButton onClick={load}>Load devices</CButton>
      <CSelect
        value={value}
        onValueChange={setValue}
        options={options}
        loading={loading}
        fieldNames={{ label: "name", value: "id" }}
        virtualListProps={{ height: 180 }}
        limit={3}
        multiple
        filterable
        clearable
        placeholder="Choose up to three devices"
        aria-label="Choose up to three devices"
      />
      <p>
        Committed value ID: {JSON.stringify(value, null, 2)}.Displayed before
        loading ID, Show the name after loading.
      </p>
    </CSpace>
  );
}
