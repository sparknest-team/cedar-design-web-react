import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;
const options = [
  { value: "beijing", label: "北京" },
  { value: "shanghai", label: "上海" },
  { value: "guangzhou", label: "广州" },
];
export default function LoadingIndicator() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState<DemoSelectValue>("beijing");
  const [selected, setSelected] = useState<DemoSelectValue>(["beijing"]);
  return (
    <CSpace direction="column" size={16} style={{ width: "100%" }}>
      <CForm layout="vertical">
        <CFormItem label="加载状态">
          <CSwitch
            value={busy}
            onValueChange={(next) => setBusy(next === true)}
          />
        </CFormItem>
        <CFormItem label="默认指示器">
          <CSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="default"
          />
        </CFormItem>
        <CFormItem label="底部加载线">
          <CSelect
            value={value}
            onValueChange={setValue}
            loading={busy}
            options={options}
            editMode="direct"
            loadingMode="line"
          />
        </CFormItem>
        <CFormItem label="多选动作">
          <CSelect
            value={selected}
            onValueChange={setSelected}
            loading={busy}
            options={options}
            multiple
            clearable
            filterable
            editMode="direct"
          />
        </CFormItem>
      </CForm>
      <p>
        加载时保留选择，暂停选择、清空和移除；搜索仍可输入，关闭加载后恢复。
      </p>
    </CSpace>
  );
}
