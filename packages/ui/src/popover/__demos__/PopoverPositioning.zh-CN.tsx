import { useState } from "react";

export default function PopoverPositioning() {
  const [rtl, setRtl] = useState(false);
  const [fit, setFit] = useState(true);
  return (
    <section>
      <CSpace wrap size={12}>
        <CCheckbox checked={rtl} onValueChange={checked => setRtl(checked === true)}>从右向左</CCheckbox>
        <CCheckbox checked={fit} onValueChange={checked => setFit(checked === true)}>对齐按钮宽度</CCheckbox>
      </CSpace>
      <div dir={rtl ? "rtl" : "ltr"} style={{ marginBlockStart: 12 }}>
        <CPopover placement="bottom-start" popupOffset={16} autoFitPopupWidth={fit} autoFitPosition={false}
          title="交付窗口" content="周五下午四点前。">
          <CButton size="sm" style={{ width: 220 }}>查看交付窗口</CButton>
        </CPopover>
      </div>
    </section>
  );
}
