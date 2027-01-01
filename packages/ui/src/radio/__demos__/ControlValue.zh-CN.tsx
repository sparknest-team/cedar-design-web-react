import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@cedar-design/ui-react/radio";

export default function ControlValue() {
  const control = useRef<RadioInstance>(null);
  const [value, setValue] = useState<RadioValue | null>(null);

  return <CSpace direction="column">
    <p>null 表示未选中；重复选择不会取消。 当前值：{value === null ? "" : String(value)}</p>
    <CRadio ref={control} checked={value} value={false} onChange={setValue}>选择 false 选项</CRadio>
    <CSpace wrap>
      <CButton size="sm" onClick={() => control.current?.select()}>选中</CButton>
      <CButton size="sm" onClick={() => control.current?.focus()}>聚焦</CButton>
      <CButton size="sm" onClick={() => setValue(null)}>重置</CButton>
    </CSpace>
    <p>只读允许聚焦，禁用不允许操作；Enter/空格只影响当前控件。</p>
    <CRadio defaultChecked readOnly>只读</CRadio>
    <CRadio defaultChecked disabled>禁用</CRadio>
  </CSpace>;
}
