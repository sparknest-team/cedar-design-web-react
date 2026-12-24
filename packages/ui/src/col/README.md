# Col

在 Row 内设置列宽、起始侧偏移和显示顺序。

```tsx
import { useState } from "react";

export default function DeliveryDetails() {
  const [plain, setPlain] = useState(false);
  return (
    <section>
      <CCheckbox checked={plain} onValueChange={checked => setPlain(checked === true)}>
        使用普通布局
      </CCheckbox>
      <CRow div={plain} gutter={[{ xs: 8, md: 24 }, 12]}>
        <CCol span={24} md={8}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>取件人</span>
            <CInput aria-label="取件人" />
          </div>
        </CCol>
        <CCol span={24} md={16}>
          <div style={{ display: "grid", gap: 4 }}>
            <span>配送备注</span>
            <CInput aria-label="配送备注" />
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
          <CCol order={0} md={{order: 1}}><CPaper bordered>订单信息</CPaper></CCol>
          <CCol order={1} md={{order: 0}}><CPaper bordered>配送状态</CPaper></CCol>
        </CRow>
      </CConfigProvider>
    </section>
  );
}
```

| 属性 | 说明 |
| --- | --- |
| `span` | 占用 0 至 24 个整数栏位，默认 24，取 0 时隐藏。 |
| `offset` | 起始侧的偏移栏数，可取 0 至 24 的整数；随书写方向改变。 |
| `order` | 控制显示顺序，支持正整数、零和负整数。 |
| `xs, sm, md, lg, xl, xxl` | 可传栏数，或含可选 span、offset、order 的对象。配置自对应断点起生效，直到被较大断点覆盖。 |
| `flex` | 非负数设置增长系数，100px 等长度设置固定基准宽度，也支持 CSS flex 字符串。偏移、排序和响应式显隐仍生效。 |

断点最小宽度（px）

| xs | sm | md | lg | xl | xxl |
| --- | --- | --- | --- | --- | --- |
| 0 | 576 | 768 | 992 | 1200 | 1600 |

包根和组件子路径均导出 `Col`、`_ColComponent` 和 `colProps`。使用 `Col.setPropsDefaults` 设置默认属性，ref 指向实际渲染的 div。

公开类型包括 `ColProps`, `ColBreakpoint`, `ColSizeDescriptor`, `ColFlex`, `ColInstance`。
