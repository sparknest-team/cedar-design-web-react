import { useState } from "react";
import type { CascaderModel, CascaderOption } from "@cedar-design/ui-react/cascader";

const fieldNames = { label: "name", value: "id", children: "nodes" };
const devices = [{
  id: "factory", name: "工厂", nodes: [
    { id: "device-1", name: "设备一" },
    { id: "device-2", name: "设备二" },
    { id: "device-3", name: "检修设备", disabled: true },
  ],
}];

export default function AsyncDevices() {
  const [value, setValue] = useState<CascaderModel | null | undefined>(["factory", "device-2"]);
  const [options, setOptions] = useState<CascaderOption[]>([]);
  const [loading, setLoading] = useState(false);
  async function load() {
    setLoading(true);
    try {
      setOptions(await Promise.resolve(devices));
    } finally {
      setLoading(false);
    }
  }
  return (
    <CSpace direction="column" size={16}>
      <CButton onClick={load}>加载设备树</CButton>
      <CCascader pathMode filterable clearable fieldNames={fieldNames}
        value={value} onValueChange={setValue} options={options} loading={loading} placeholder="选择设备路径" />
      <p>已提交路径：{typeof value === "string" ? value : JSON.stringify(value, null, 2)}。标签与 ID 分离，异步加载后自动回显。</p>
    </CSpace>
  );
}
