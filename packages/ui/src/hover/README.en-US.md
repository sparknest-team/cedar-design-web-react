# Hover

Attach the ref supplied by Hover to an HTML element. Pass a CSS property map or an enter/leave callback to value. The optional device prop accepts desktop or mobile. Hover.Overlay accepts independent hovering and focusing flags. Place it inside a positioned host to cover that host.

```tsx
import { useState } from "react";
import { useHoverOverlay } from "@cedar-design/ui-react/hover";

export default function DeliveryHover() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <CHover value={handleHovering}>
        {(ref) => (
          <button
            type="button"
            ref={ref}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            style={{ position: "relative" }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            Delivery details
            <CHover.Overlay hovering={hovering} focusing={focused} />
          </button>
        )}
      </CHover>
      {open && <p>Delivery takes two business days.</p>}
      <CHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {(ref) => <span ref={ref}>Delivery coverage</span>}
      </CHover>
    </div>
  );
}
```

Hover styles restore the original inline values and priorities on leave, on device changes and when the host is removed. Mouse and keyboard focus are independent. The device option uses the owner document’s user agent.

## CSS variables

| CSS | Default |
| --- | --- |
| `--c-hover-overlay-opacity` | `0.04` |
| `--c-hover-overlay-focusing-opacity` | `0.12` |
| `--c-hover-transition-duration` | `var(--c-sys-motion-duration-fast)` |
