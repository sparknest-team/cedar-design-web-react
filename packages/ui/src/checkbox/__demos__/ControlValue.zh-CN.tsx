import { useRef, useState } from "react";
import type { CheckboxInstance, CheckboxValue } from "@cedar-design/ui-react/checkbox";

export default function ControlValue() {
  const control = useRef<CheckboxInstance>(null);
  const [value, setValue] = useState(false);
  const [selected, setSelected] = useState<CheckboxValue[]>([0]);

  return <CSpace direction="column">
    <p>布尔模型始终返回布尔值；数组模型用 value 标识选项。 当前值：{String(value)}</p>
    <CCheckbox ref={control} checked={value} onValueChange={next => setValue(next === true)}>启用通知</CCheckbox>
    <CSpace wrap>
      <CButton size="sm" onClick={() => control.current?.toggle()}>切换选择</CButton>
      <CButton size="sm" onClick={() => control.current?.focus()}>聚焦</CButton>
      <CButton size="sm" onClick={() => setValue(false)}>重置</CButton>
    </CSpace>
    <p>数组模型：{JSON.stringify(selected, null, 2)}</p>
    <CCheckbox checked={selected} value={0} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>数值 0</CCheckbox>
    <CCheckbox checked={selected} value={false} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>布尔 false</CCheckbox>
    <p>只读允许聚焦，禁用不允许操作；Enter/空格只影响当前控件。</p>
    <CCheckbox defaultChecked readOnly>只读</CCheckbox>
    <CCheckbox defaultChecked disabled>禁用</CCheckbox>
  </CSpace>;
}
