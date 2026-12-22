`Hover` 通过鼠标进入和离开更新目标元素的行内样式或通知回调；`Hover.Overlay`（`HoverOverlay`）根据显式的 `hovering` 与 `focusing` 状态绘制装饰遮层。两者可与 `useHoverOverlay` 独立组合，遮层不接管点击和键盘语义。

## 基础示例

### 悬停与焦点

将鼠标移入按钮观察悬停状态，再通过 `Tab` 聚焦观察焦点状态。按钮保持自身交互语义，`Hover` 仅处理 `mouseenter` / `mouseleave`，键盘焦点由宿主的 `onFocus` / `onBlur` 传入。

<demo src="./__demos__/HoverDemo.zh-CN.tsx"></demo>
