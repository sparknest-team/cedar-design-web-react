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
          Switch and focus the north gate
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => move()}>
          Restore and focus the entrance
        </CButton>
      </CSpace>
      <p style={{ margin: 0 }}><output aria-live="polite">{reference || "Reference unchanged"}</output></p>
      <div style={{ position: "relative", display: "flex", gap: 16, paddingBlockEnd: 72 }}>
        <CTrigger ref={trigger} open trigger="manual" popupContainer={false} placement="bottom-start" content="Pickup instructions for today">
          <CButton>Warehouse entrance</CButton>
        </CTrigger>
        <CButton variant="outline" ref={northGate}>North gate pickup</CButton>
      </div>
    </CSpace>
  );
}
