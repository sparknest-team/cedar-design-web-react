import { useState } from "react";

export default function InputTagLoadingState() {
  const [busy, setBusy] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <CSwitch aria-label="加载状态" value={busy} onValueChange={(next) => setBusy(next === true)} />
        <span>加载状态</span>
      </CSpace>
      <CInputTag
        aria-label="加载中的配送标签"
        loading={busy}
        loadingMode="line"
        placeholder="加载时仍可输入草稿"
        defaultValue={["当前标签"]}
      />
    </CSpace>
  );
}
