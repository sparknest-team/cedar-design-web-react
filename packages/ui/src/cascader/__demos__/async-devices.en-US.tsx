import { useState } from "react";
import type { CascaderModel, CascaderOption } from "@cedar-design/ui-react/cascader";

const fieldNames = { label: "name", value: "id", children: "nodes" };
const devices = [{
  id: "factory", name: "Factory", nodes: [
    { id: "device-1", name: "Device one" },
    { id: "device-2", name: "Device two" },
    { id: "device-3", name: "Unavailable device", disabled: true },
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
      <CButton onClick={load}>Load device tree</CButton>
      <CCascader pathMode filterable clearable fieldNames={fieldNames}
        value={value} onValueChange={setValue} options={options} loading={loading} placeholder="Choose a device path" />
      <p>Submitted path: {typeof value === "string" ? value : JSON.stringify(value, null, 2)}. Labels and IDs are separated; the selected label appears after loading.</p>
    </CSpace>
  );
}
