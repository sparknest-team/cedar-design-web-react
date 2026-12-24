const placements = ["top", "right", "bottom", "left"] as const;

export default function TriggerPlacement() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(100px, 1fr))",
        gap: "calc(var(--c-sys-space-8) * 2)",
        padding: "calc(var(--c-sys-space-8) * 3)",
      }}
    >
      {placements.map((placement) => (
        <CTrigger
          key={placement}
          trigger="click"
          placement={placement}
          popupOffset={10}
          showArrow
          content={
            <div
              style={{
                padding: "var(--c-sys-space-4) var(--c-sys-space-5)",
                color: "var(--c-sys-color-content-primary)",
                background: "var(--c-sys-color-surface-overlay)",
                border: "1px solid var(--c-sys-color-border-default)",
                borderRadius: "var(--c-sys-radius-sm)",
              }}
            >
              {placement}
            </div>
          }
        >
          <CButton variant="outline">{placement}</CButton>
        </CTrigger>
      ))}
    </div>
  );
}
