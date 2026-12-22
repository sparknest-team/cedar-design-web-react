import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;

export default function SelectAsyncDevices() {
  const [value, setValue] = useState<DemoSelectValue>([2]);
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
            name: `设备 ${index + 1}`,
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
      <CButton onClick={load}>加载设备列表</CButton>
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
        placeholder="最多选择三个设备"
        aria-label="最多选择三个设备"
      />
      <p>
        已提交 ID：{JSON.stringify(value)}。加载前显示 ID，加载后自动回显名称。
      </p>
    </CSpace>
  );
}
