# Overlay

The component keeps the reading direction of its source when mounted in another container. The nearest native `dir` takes precedence over `ConfigProvider`. Set `dir="rtl"` or `dir="ltr"` on the component to override both.

Overlay opens in the document body by default. Pass a selector or element to `popupContainer` to choose its host, or `false` to render inline. Use `open` and `onOpenChange` for controlled state or `defaultOpen` for an initially open overlay. Only the active layer handles Escape and backdrop clicks. The backdrop closes after a press and click on the backdrop itself. Set `escToClose` or `overlayClosable` to `false` to keep it open. Scroll locking lasts through the leave transition. Set `unmountOnClose` to `false` to retain child state after closing.

```tsx
import { useRef, useState } from "react";
import type { ButtonInstance } from "@cedar-design/ui-react/button";

export default function ShippingBackdrop() {
  const [open, setOpen] = useState(false);
  const opener = useRef<ButtonInstance>(null);
  return (
    <>
      <CButton
        ref={opener}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Show shipping note
      </CButton>
      <COverlay
        open={open}
        onOpenChange={setOpen}
        onClosed={() => opener.current?.focus()}
      >
        <section
          aria-label="Shipping note"
          style={{ background: "Canvas", color: "CanvasText", padding: 20 }}
        >
          <p>Delivery updates arrive by email.</p>
          <CButton autoFocus onClick={() => setOpen(false)}>
            Close shipping note
          </CButton>
        </section>
      </COverlay>
    </>
  );
}
```
