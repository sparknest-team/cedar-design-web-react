# Row

Arrange columns in a 24-column grid.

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
| `gutter` | Defaults to 16 px on both axes. A number or breakpoint map sets horizontal spacing only. A pair sets horizontal then vertical spacing. Distances are finite nonnegative pixel values. |
| `align` | Cross-axis alignment. Accepts start (default), center, end or stretch. |
| `justify` | Main-axis alignment. Accepts start (default), center, end, space-around or space-between. |
| `wrap` | Wraps columns by default. Set false to keep them on one line. |
| `div` | Renders this row and its columns as plain divs, preserving children and their input state. Nested rows control their own layout. |

Breakpoint minimum widths in pixels

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

Both the package root and the component entry export `Row`, `_RowComponent` and `rowProps`. Use `Row.setPropsDefaults` to configure defaults. The ref points to the rendered div.

Exported types include `RowProps`, `RowGutter`, `RowAlign`, `RowJustify`, `RowInstance`.
