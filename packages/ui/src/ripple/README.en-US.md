# Ripple

Ripple decorates an existing HTML element. Attach the ref passed to its child function to the interactive host. For direct integration, use useRippleRef with the same optional color and disabled settings. Disabling the effect preserves native clicks and keyboard behavior. A global Context.enableRipple change controls subsequent waves. Color updates apply to newly created waves.

```tsx
import { useState, type CSSProperties } from "react";
import { useRippleRef } from "@cedar-design/ui-react/ripple";

const surfaceStyle: CSSProperties = {
  position: "relative",
  overflow: "hidden",
  padding: "8px 20px",
  border: "1px solid var(--c-sys-color-border-default)",
  borderRadius: "var(--c-sys-radius-sm)",
  cursor: "pointer",
};

const slowMotion = {
  ...surfaceStyle,
  "--c-ripple-expand-duration": "600ms",
  "--c-ripple-fade-duration": "800ms",
} as CSSProperties;

export default function RippleCounter() {
  const [count, setCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const slowRef = useRippleRef<HTMLDivElement>({ disabled });
  return (
    <CSpace wrap align="center" size={12}>
      <CCheckbox
        checked={disabled}
        onValueChange={(checked) => setDisabled(checked === true)}
      >
        Disable this ripple
      </CCheckbox>
      <CRipple color="#4278cc" disabled={disabled}>
        {(ref) => (
          <div
            role="button"
            tabIndex={0}
            ref={ref}
            style={surfaceStyle}
            onClick={() => setCount((value) => value + 1)}
          >
            Confirm delivery
          </div>
        )}
      </CRipple>
      <output>Confirmations {count}</output>
      <div
        role="button"
        tabIndex={0}
        ref={slowRef}
        style={slowMotion}
        onClick={() => setCount((value) => value + 1)}
      >
        Confirm with a slower ripple
      </div>
    </CSpace>
  );
}
```

## CSS variables

| CSS | Default |
| --- | --- |
| `--c-ripple-color` | `currentColor` |
| `--c-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--c-ripple-expand-duration` | `200ms` |
| `--c-ripple-fade-duration` | `140ms` |
