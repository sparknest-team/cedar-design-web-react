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
              aria-label="Draft note"
              defaultValue="First draft"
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
          <CButton>Edit note</CButton>
        </CTrigger>
        <CButton variant="outline">Leave the editor</CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>{moved ? "Popup container two" : "Popup container one"}</p>
      <div ref={setFirst} data-popup-destination="first" />
      <div ref={setSecond} data-popup-destination="second" />
    </CSpace>
  );
}
