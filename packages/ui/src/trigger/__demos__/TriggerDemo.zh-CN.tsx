export default function TriggerDemo() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "calc(var(--c-sys-space-8) * 2) var(--c-sys-space-6)",
      }}
    >
      <CTrigger
        trigger="click"
        popupOffset={10}
        showArrow
        content={
          <div
            style={{
              maxWidth: 260,
              padding: "var(--c-sys-space-5) var(--c-sys-space-6)",
              color: "var(--c-sys-color-content-primary)",
              background: "var(--c-sys-color-surface-overlay)",
              border: "1px solid var(--c-sys-color-border-default)",
              borderRadius: "var(--c-sys-radius-md)",
            }}
          >
            Trigger 只负责浮层行为，面板外观由使用者决定。
          </div>
        }
      >
        <CButton>点击打开</CButton>
      </CTrigger>
    </div>
  );
}
