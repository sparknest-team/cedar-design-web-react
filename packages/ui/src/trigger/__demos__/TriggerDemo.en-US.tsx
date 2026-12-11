import { useId, useState } from "react";

export default function DeliveryDetails() {
  const id = useId();
  const [atPointer, setAtPointer] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={atPointer} onValueChange={(next) => setAtPointer(next === true)}>
        Open at the pointer with a right-click
      </CCheckbox>
      <CTrigger
        key={String(atPointer)}
        trigger={atPointer ? "contextMenu" : "click"}
        alignPoint={atPointer}
        placement="bottom-start"
        popupOffset={atPointer ? 0 : 8}
        showArrow={!atPointer}
        renderReference={({ open, bindReference }) => (
          <div>
            <CButton {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
              Delivery details
            </CButton>
          </div>
        )}
        content={
          <div
            id={id}
            role="group"
            aria-label="Delivery information"
            style={{
              padding: "10px 14px",
              color: "var(--c-sys-color-content-primary)",
              background: "var(--c-sys-color-surface-overlay)",
              border: "1px solid var(--c-sys-color-border-default)",
              borderRadius: "var(--c-sys-radius-md)",
            }}
          >
            Delivery takes two business days.
          </div>
        }
      />
    </CSpace>
  );
}
