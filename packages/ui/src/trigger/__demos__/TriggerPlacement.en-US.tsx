import { useId, useState } from "react";

type Placement = "bottom-start" | "top-end" | "right";

const placementOptions = [
  { value: "bottom-start", label: "Bottom start" },
  { value: "top-end", label: "Top end" },
  { value: "right", label: "Right" },
];

export default function TriggerPlacement() {
  const [placement, setPlacement] = useState<Placement>("bottom-start");
  const [rtl, setRtl] = useState(false);
  const [arrow, setArrow] = useState(true);
  const id = useId();
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>Popup placement</span>
          <CSelect
            aria-label="Popup placement"
            value={placement}
            options={placementOptions}
            clearable={false}
            style={{ width: 150 }}
            onValueChange={(next) => {
              if (next === "bottom-start" || next === "top-end" || next === "right") setPlacement(next);
            }}
          />
        </CSpace>
        <CCheckbox checked={rtl} onValueChange={(next) => setRtl(next === true)}>
          Right to left
        </CCheckbox>
        <CCheckbox checked={arrow} onValueChange={(next) => setArrow(next === true)}>
          Show arrow
        </CCheckbox>
      </CSpace>
      <div dir={rtl ? "rtl" : "ltr"} style={{ minHeight: 122, display: "grid", placeItems: "center" }}>
        <CTrigger
          trigger="click"
          placement={placement}
          autoFitPosition={false}
          showArrow={arrow}
          popupOffset={8}
          renderReference={({ open, bindReference }) => (
            <CButton variant="outline" {...bindReference({ "aria-expanded": open, "aria-controls": open ? id : undefined })}>
              View warehouse position
            </CButton>
          )}
          content={
            <div
              id={id}
              role="group"
              aria-label="Warehouse location"
              style={{
                padding: "10px 14px",
                color: "var(--c-sys-color-content-primary)",
                background: "var(--c-sys-color-surface-overlay)",
                border: "1px solid var(--c-sys-color-border-default)",
                borderRadius: "var(--c-sys-radius-sm)",
              }}
            >
              Warehouse west gate
            </div>
          }
        />
      </div>
    </CSpace>
  );
}
