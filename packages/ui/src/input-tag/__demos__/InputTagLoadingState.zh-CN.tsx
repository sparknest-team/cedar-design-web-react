import { useState } from "react";

export default function InputTagLoadingState() {
  const [loading, setLoading] = useState(true);
  return (
    <CSpace direction="column" style={{ width: "100%" }} size={16}>
      <CForm layout="vertical">
        <CFormItem label="加载状态">
          <CSwitch aria-label="加载状态" value={loading} onValueChange={(next) => setLoading(next === true)} />
        </CFormItem>
      </CForm>
      <CInputTag aria-label="受控加载标签输入" loading={loading} defaultValue={["示例"]} />
      <p style={{ margin: 0 }}>通过 loading 显式控制等待展示，普通事件返回 Promise 不会自动加载。</p>
    </CSpace>
  );
}
