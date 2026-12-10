import { type ComponentRef, useRef, useState } from "react";

export default function TriggerRetarget() {
  const trigger = useRef<ComponentRef<typeof CTrigger>>(null);
  const northGate = useRef<HTMLButtonElement>(null);
  const [reference, setReference] = useState("");

  function move(target?: HTMLButtonElement) {
    const instance = trigger.current;
    if (!instance) return;
    instance.setReference(target);
    setReference(instance.getReference()?.textContent ?? "");
    instance.focusReference();
  }

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => move(northGate.current ?? undefined)}>
          切换到北门并聚焦
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => move()}>
          还原入口并聚焦
        </CButton>
      </CSpace>
      <p style={{ margin: 0 }}><output aria-live="polite">{reference || "尚未切换"}</output></p>
      <div style={{ position: "relative", display: "flex", gap: 16, paddingBlockEnd: 72 }}>
        <CTrigger ref={trigger} open trigger="manual" popupContainer={false} placement="bottom-start" content="今日取货指引">
          <CButton>仓库入口</CButton>
        </CTrigger>
        <CButton variant="outline" ref={northGate}>北门取货处</CButton>
      </div>
    </CSpace>
  );
}
