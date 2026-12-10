import { useState } from "react";

export default function TriggerFocusMove() {
  const [first, setFirst] = useState<HTMLDivElement | null>(null);
  const [second, setSecond] = useState<HTMLDivElement | null>(null);
  const [moved, setMoved] = useState(false);

  return (
    <CSpace direction="column" size={8}>
      <CSpace wrap size={8}>
        <CTrigger
          trigger="focus"
          popupContainer={(moved ? second : first) ?? false}
          popupStyle={{
            background: "var(--c-sys-color-surface-overlay)",
            color: "var(--c-sys-color-content-primary)",
            border: "1px solid var(--c-sys-color-border-default)",
            padding: 6,
          }}
          content={
            <CInput
              aria-label="草稿备注"
              defaultValue="第一版备注"
              size="sm"
              onKeyDown={(event) => {
                if (event.altKey && event.key === "ArrowDown") {
                  event.preventDefault();
                  setMoved((value) => !value);
                }
              }}
            />
          }
        >
          <CButton>编辑备注</CButton>
        </CTrigger>
        <CButton variant="outline">离开编辑区</CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>{moved ? "弹层容器二" : "弹层容器一"}</p>
      <div ref={setFirst} data-popup-destination="first" />
      <div ref={setSecond} data-popup-destination="second" />
    </CSpace>
  );
}
