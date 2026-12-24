import { useState, type CSSProperties } from "react";
import { useRippleRef } from "@cedar-design/ui-react/ripple";

const surfaceStyle: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  padding: "8px 20px",
  border: "1px solid var(--c-sys-color-border-default)",
  borderRadius: "var(--c-sys-radius-sm)",
  color: "var(--c-sys-color-action-primary)",
  background: "var(--c-sys-color-surface-overlay)",
  cursor: "pointer",
};

const slowMotion: CSSProperties = {
  ...surfaceStyle,
  "--c-ripple-expand-duration": "600ms",
  "--c-ripple-fade-duration": "800ms",
} as CSSProperties;

export default function RippleDemo() {
  const [disabled, setDisabled] = useState(false);
  const slowRef = useRippleRef<HTMLDivElement>({ disabled });
  return (
    <CSpace wrap align="center">
      <CRipple disabled={disabled}>
        {(ref) => (
          <div role="button" tabIndex={0} ref={ref} style={surfaceStyle}>
            Ripple
          </div>
        )}
      </CRipple>
      <div role="button" tabIndex={0} ref={slowRef} style={slowMotion}>
        600ms Spread / 800ms Fade out
      </div>
      <CButton onClick={() => setDisabled((value) => !value)}>
        {disabled ? "Enable ripple" : "Disable ripple"}
      </CButton>
    </CSpace>
  );
}
