# Hover

将 Hover 子函数收到的 ref 绑定到 HTML 元素。value 可传入 CSS 属性对象，或接收进入与离开状态的回调。device 可指定 desktop 或 mobile。将 Hover.Overlay 放在已定位的宿主中，分别传入 hovering 和 focusing，即可单独控制悬停与焦点反馈。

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
            配送详情
            <CHover.Overlay hovering={hovering} focusing={focused} />
          </button>
        )}
      </CHover>
      {open && <p>配送需要两个工作日。</p>}
      <CHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {(ref) => <span ref={ref}>配送范围</span>}
      </CHover>
    </div>
  );
}
```

鼠标离开、切换设备条件或卸载宿主时，Hover 恢复原有行内值和优先级。悬停与键盘焦点可分别控制。设备条件根据宿主文档的用户代理判断。

## CSS 变量

| CSS | 默认值 |
| --- | --- |
| `--c-hover-overlay-opacity` | `0.04` |
| `--c-hover-overlay-focusing-opacity` | `0.12` |
| `--c-hover-transition-duration` | `var(--c-sys-motion-duration-fast)` |
