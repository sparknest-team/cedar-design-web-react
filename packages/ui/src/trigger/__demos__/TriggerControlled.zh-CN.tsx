import { type ComponentRef, useId, useRef, useState } from "react";

const gapOptions = [
  { value: "8", label: "8px" },
  { value: "24", label: "24px" },
];

export default function TriggerControlled() {
  const trigger = useRef<ComponentRef<typeof CTrigger>>(null);
  const [open, setOpen] = useState(false);
  const [allow, setAllow] = useState(false);
  const [offset, setOffset] = useState(8);
  const [message, setMessage] = useState("");
  const panel = useId();

  function request(next: boolean) {
    if (next) {
      setOpen(true);
    } else if (allow) {
      setMessage("已同意关闭");
      setOpen(false);
    } else {
      setMessage("已拒绝关闭");
    }
  }
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={allow} onValueChange={(next) => setAllow(next === true)}>
          允许关闭
        </CCheckbox>
        <CSpace align="center" size={6}>
          <span>锚点间距</span>
          <CSelect
            aria-label="锚点间距"
            value={String(offset)}
            options={gapOptions}
            clearable={false}
            style={{ width: 96 }}
            onValueChange={(next) => {
              if (typeof next === "string") setOffset(Number(next));
            }}
          />
        </CSpace>
      </CSpace>
      <CSpace wrap align="center" size={8}>
        <CTrigger
          ref={trigger}
          open={open}
          onOpenChange={request}
          trigger="click"
          placement="bottom-start"
          popupOffset={offset}
          autoFitPosition={false}
          restoreFocus
          escToClose
          renderReference={({ open: shown, bindReference }) => (
            <CButton {...bindReference({ "aria-expanded": shown, "aria-controls": shown ? panel : undefined })}>
              打开库存说明
            </CButton>
          )}
          content={
            <div
              id={panel}
              role="group"
              aria-label="库存说明"
              style={{
                padding: 12,
                color: "var(--c-sys-color-content-primary)",
                background: "var(--c-sys-color-surface-overlay)",
                border: "1px solid var(--c-sys-color-border-default)",
                borderRadius: "var(--c-sys-radius-sm)",
                display: "grid",
                gap: 8,
              }}
            >
              <CInput aria-label="备注" placeholder="备注" size="sm" />
              <CButton size="xs" variant="outline" onClick={() => trigger.current?.close()}>
                调用关闭方法
              </CButton>
            </div>
          }
        />
        <CButton variant="outline">查看外部记录</CButton>
      </CSpace>
      <output aria-live="polite">{message}</output>
    </CSpace>
  );
}
