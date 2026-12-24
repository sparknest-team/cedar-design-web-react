# Overlay

即使挂载到其他容器，组件也沿用声明位置的阅读方向。最近的原生 `dir` 优先于 `ConfigProvider` 的设置；给组件传入 `dir="rtl"` 或 `dir="ltr"` 可以显式指定方向。

Overlay 默认挂载到文档 body。`popupContainer` 可传选择器、元素或 `false`，传 `false` 时原地渲染。受控模式使用 `open` 和 `onOpenChange`，非受控模式使用 `defaultOpen`。顶层处理 Escape 和背景点击；在背景本身按下并点击才触发关闭。可通过 `escToClose` 和 `overlayClosable` 分别关闭这两种行为。滚动锁持续到离场过渡结束。`unmountOnClose` 设为 `false` 可在关闭后保留子内容状态。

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
        查看配送说明
      </CButton>
      <COverlay
        open={open}
        onOpenChange={setOpen}
        onClosed={() => opener.current?.focus()}
      >
        <section
          aria-label="配送说明"
          style={{ background: "Canvas", color: "CanvasText", padding: 20 }}
        >
          <p>配送进度将通过邮件通知。</p>
          <CButton autoFocus onClick={() => setOpen(false)}>
            关闭配送说明
          </CButton>
        </section>
      </COverlay>
    </>
  );
}
```
