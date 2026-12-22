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

export default function RippleCounter() {
  const [count, setCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const slowRef = useRippleRef<HTMLButtonElement>({ disabled });
  return (
    <CSpace wrap align="center" size={12}>
      <CCheckbox
        checked={disabled}
        onValueChange={(next) => setDisabled(next === true)}
      >
        Disable this ripple
      </CCheckbox>
      <CRipple color="#4278cc" disabled={disabled}>
        {(ref) => (
          <button data-native-demo
            type="button"
            ref={ref}
            style={surfaceStyle}
            onClick={() => setCount((value) => value + 1)}
          >
            Confirm delivery
          </button>
        )}
      </CRipple>
      <button data-native-demo
        ref={slowRef}
        type="button"
        style={slowMotion}
        onClick={() => setCount((value) => value + 1)}
      >
        Confirm with a slower ripple
      </button>
      <output>Confirmations {count}</output>
    </CSpace>
  );
}
