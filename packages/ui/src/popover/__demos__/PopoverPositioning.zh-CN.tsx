import { useState } from "react";

export default function PopoverPositioning() {
  const [rtl, setRtl] = useState(false);
  const [fit, setFit] = useState(true);
  return (
    <section>
      <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> 从右向左</label>{" "}
      <label><input type="checkbox" checked={fit} onChange={event => setFit(event.target.checked)} /> 对齐按钮宽度</label>
      <div dir={rtl ? "rtl" : "ltr"} style={{ marginBlockStart: 12 }}>
        <CPopover placement="bottom-start" popupOffset={16} autoFitPopupWidth={fit} autoFitPosition={false}
          title="交付窗口" content="周五下午四点前。">
          <button type="button" style={{ width: 220 }}>查看交付窗口</button>
        </CPopover>
      </div>
    </section>
  );
}
