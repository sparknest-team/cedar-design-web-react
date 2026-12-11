import { useState } from "react";
export default function DemoLoading() {
  const [busy, setBusy] = useState(true);
  const [value, setValue] = useState("加载时仍可编辑");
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
          <CInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="加载时仍可编辑"
            loadingMode="default"
          />
        </CFormItem>
        <CFormItem label="底部加载线">
          <CInput
            value={value}
            onValueChange={(next) => setValue(next ?? "")}
            loading={busy}
            placeholder="加载时仍可编辑"
            loadingMode="line"
          />
        </CFormItem>
      </CForm>
      <p>切换加载状态；加载时仍可输入和清空。</p>
    </CSpace>
  );
}
