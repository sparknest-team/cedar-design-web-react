import { useState } from "react";

export default function PopoverRetainedDraft() {
  const [reset, setReset] = useState(false);
  return (
    <section>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={reset} onValueChange={checked => setReset(checked === true)}>关闭后卸载内容</CCheckbox>
        <CPopover title="配送草稿" popupContainer={false} unmountOnClose={reset}
          content={<div style={{ display: "grid", gap: 4 }}><span>草稿文本</span><CInput aria-label="草稿文本" defaultValue="使用侧门" /></div>}>
          <CButton size="sm">打开配送草稿</CButton>
        </CPopover>
      </CSpace>
    </section>
  );
}
