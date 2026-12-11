import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

const popupProps = { clickOutsideToClose: false };

export default function TimeFieldDefaultState() {
  const [readOnly, setReadOnly] = useState(false);
  const [time, setTime] = useState<TimeValue>("09:00");
  const [visible, setVisible] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12} style={{ maxWidth: 650 }}>
      <CSpace wrap align="center">
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>设为只读</CCheckbox>
        <CButton variant="outline" disabled={readOnly} onClick={() => setVisible((open) => !open)}>
          {visible ? "关闭受控面板" : "打开受控面板"}
        </CButton>
      </CSpace>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
        <section aria-label="非受控时间">
          <p>非受控初始值由 defaultValue 设置。</p>
          <CTime aria-label="非受控时间" editMode="direct" defaultValue="09:00" format="HH:mm"
            readOnly={readOnly} clearable popupProps={popupProps}
            onOpenChange={(next) => { if (!next) setCloseRequests((count) => count + 1); }} />
          <p>关闭请求数：<output>{closeRequests}</output></p>
        </section>
        <section aria-label="受控时间">
          <p>受控值与面板展开状态都由父组件管理。</p>
          <CTime aria-label="受控时间" editMode="direct" value={time} onValueChange={setTime} format="HH:mm"
            open={visible} onOpenChange={setVisible} readOnly={readOnly} clearable popupProps={popupProps} />
          <p>已提交时间和面板状态：<output>{String(time ?? "undefined")} / {visible ? "已打开" : "已关闭"}</output></p>
        </section>
      </div>
    </CSpace>
  );
}
