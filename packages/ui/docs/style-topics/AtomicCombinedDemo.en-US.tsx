import { useEffect, useState } from "react";
import "@cedar-design/ui-react/style";

function bannerBackground(width: number) {
  if (width >= 1920) return "var(--c-sys-color-status-success)";
  if (width >= 1200) return "var(--c-sys-color-status-danger)";
  if (width >= 992) return "var(--c-sys-color-status-warning)";
  if (width >= 768) return "var(--c-sys-color-status-info)";
  return "var(--c-sys-color-action-primary)";
}

export default function AtomicCombinedDemo() {
  const [width, setWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1024));

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div style={{ fontSize: "var(--c-font-size-md)" }}>
      <div
        style={{
          padding: 16,
          borderRadius: 8,
          border: "1px solid var(--c-sys-color-border-default)",
          background: "var(--c-sys-color-surface-page)",
          color: "var(--c-sys-color-content-primary)",
        }}
      >
        <div style={{ marginBottom: 12, fontWeight: 600 }}>c-bg-body + c-text-md</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <span style={{ color: "var(--c-sys-color-action-primary)" }}>c-text-primary</span>
          <span style={{ color: "var(--c-sys-color-status-success)" }}>c-text-success</span>
          <span style={{ color: "var(--c-sys-color-status-danger)" }}>c-text-danger</span>
        </div>
        <div
          style={{
            padding: 16,
            borderRadius: 4,
            background: bannerBackground(width),
            color: "#fff",
            fontSize: "var(--c-font-size-lg)",
          }}
        >
          <div>
            c-bg-primary · Uno / TW <code style={{ fontSize: 12, opacity: 0.95 }}>c-text-lg</code>
            <div style={{ marginTop: 6, fontSize: "var(--c-font-size-sm)", opacity: 0.9 }}>
              Overlay: sm:c-bg-info → md:c-bg-warning → lg:c-bg-danger → xl:c-bg-success
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
