import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const regions = [{
  value: "north",
  label: "北区",
  children: [
    { value: "N-A", label: "北区 A 站" },
    { value: "N-B", label: "北区 B 站" },
    { value: "N-C", label: "停用站点", disabled: true },
  ],
}];

export default function StrictBranchSelection() {
  const [strict, setStrict] = useState(false);
  const [value, setValue] = useState<CascaderModel>([]);
  return <CConfigProvider locale={cedarZhCN}>
    <div style={{ display: "grid", gap: 8, maxWidth: 460 }}>
      <CCheckbox checked={strict} onValueChange={next => {
        setStrict(next === true);
        setValue([]);
      }}>父项和子项独立选择</CCheckbox>
      <CButton onClick={() => setValue([])}>重置选择</CButton>
      <CCascaderPanel aria-label="配送站点分组" options={regions} multiple checkStrictly={strict}
        value={value} onValueChange={setValue} />
      <p>已选值 <output>{JSON.stringify(value)}</output></p>
    </div>
  </CConfigProvider>;
}
