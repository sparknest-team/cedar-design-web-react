通过 `Ripple` 渲染函数组件或 `useRippleRef` Hook 在交互元素上添加点击、触摸或键盘水波效果。

## 基础示例

### 基本使用

支持触摸、鼠标主键和宿主 `Enter` / `Space`。鼠标水波从按下位置扩散，松开或窗口失焦时结束，忽略非主键及触摸产生的兼容鼠标事件；键盘水波从中心扩散，建议使用原生按钮承载交互。可通过 `color`、`disabled` 或 `--c-ripple-*` CSS 变量控制颜色、启停与动画时长。

<demo src="./__demos__/RippleDemo.zh-CN.tsx"></demo>
