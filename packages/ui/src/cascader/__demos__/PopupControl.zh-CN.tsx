import { useState } from "react";

const regions = [{
  value: "east",
  label: "东区",
  children: [
    { value: "port", label: "港口站" },
    { value: "hub", label: "中心站" },
  ],
}];

export default function PopupControl() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"top-start" | "bottom-start">("bottom-start");

  return <div style={{ display: "grid", gap: 12 }}>
    <CSpace wrap size={8}>
      <span>弹层位置</span>
      <CRadioGroup aria-label="弹层位置" variant="enclosed" value={placement}
        options={[{ label: "下方", value: "bottom-start" }, { label: "上方", value: "top-start" }]}
        onChange={next => setPlacement(next === "top-start" ? "top-start" : "bottom-start")} />
    </CSpace>
    <CCascader editMode="direct" aria-label="通过图标展开" placeholder="通过图标展开" options={regions} defaultValue="port"
      openTriggerTarget="icon" open={open} onOpenChange={setOpen}
      triggerProps={{ placement, popupOffset: 8 }} />
    <CButton disabled={!open} onClick={() => setOpen(false)}>关闭地区选择</CButton>
  </div>;
}
