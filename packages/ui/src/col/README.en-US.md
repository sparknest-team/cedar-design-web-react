# Col

Set a column’s width, logical offset and visual order inside a Row.

```tsx
import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <CCheckbox checked={plain} onValueChange={checked => setPlain(checked === true)}>
        Use plain layout
      </CCheckbox>
      <CRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <CCol span={24} md={8}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>Recipient</span>
            <CInput aria-label="Recipient" />
          </div>
        </CCol>
        <CCol span={24} md={16}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>Delivery notes</span>
            <CInput aria-label="Delivery notes" />
          </div>
        </CCol>
      </CRow>
      <CConfigProvider prefixCls="dispatch">
        <style>{`
          .dispatch-row { display: flex; }
          .dispatch-col--order { order: var(--dispatch-col-order); }
          @media (min-width: 768px) { .dispatch-col--order-md { order: var(--dispatch-col-order-md); } }
          .dispatch-paper--bordered { border: 1px solid currentColor; padding: .5em; }
        `}</style>
        <CRow gutter={8}>
          <CCol order={0} md={{order: 1}}><CPaper bordered>Order details</CPaper></CCol>
          <CCol order={1} md={{order: 0}}><CPaper bordered>Delivery status</CPaper></CCol>
        </CRow>
      </CConfigProvider>
    </section>
  );
}
```

| Prop | Behavior |
| --- | --- |
| `span` | An integer from 0 to 24. Defaults to 24. Zero hides the column. |
| `offset` | An integer from 0 to 24. Adds space on the inline start side, following the writing direction. |
| `order` | A signed integer controlling visual order. |
| `xs, sm, md, lg, xl, xxl` | A span number or an object with optional span, offset and order. Values apply at the named breakpoint and above until overridden. |
| `flex` | A nonnegative number sets the grow factor. Lengths such as 100px set a fixed basis. Also accepts CSS flex strings. Offsets, order and responsive visibility remain active. |

Breakpoint minimum widths in pixels

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

Both the package root and the component entry export `Col`, `_ColComponent` and `colProps`. Use `Col.setPropsDefaults` to configure defaults. The ref points to the rendered div.

Exported types include `ColProps`, `ColBreakpoint`, `ColSizeDescriptor`, `ColFlex`, `ColInstance`.
