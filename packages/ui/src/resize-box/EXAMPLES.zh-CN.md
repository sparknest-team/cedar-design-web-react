拖动边缘手柄或通过键盘调节容器的宽度与高度。

## 基础示例

### 基础用法

`ResizeBox` 伸缩框组件的基础使用。通过设置 `directions`，可以指定四条边中的哪几条边可以进行伸缩。

<demo src="./__demos__/ResizeBoxBasic.zh-CN.tsx"></demo>

## 布局与排列

### 在布局中使用

`Layout` 组件中集成了 `ResizeBox` 能力，可以在布局中使用可伸缩的侧边栏，内容区随剩余宽度自适应。

<demo src="./__demos__/ResizeBoxLayout.zh-CN.tsx"></demo>

## 交互与控制

### 受控的高宽

受控的宽高遵循 CSS 的 `box-sizing`：`border-box` 包含边框和内边距，`content-box` 只计算内容区。通过 `width`、`height` 配合 `onWidthChange`、`onHeightChange` 受控管理容器尺寸。

<demo src="./__demos__/ResizeBoxControlled.zh-CN.tsx"></demo>

### 定制伸缩杆内容

手柄可聚焦，使用 `spinbutton` 表示有限非负、无固定上限的像素尺寸，`aria-valuemin` 为 `0`，不设置虚构的 `aria-valuemax`。名称与像素值文本跟随 `Locale` / `ConfigProvider`，鼠标和触摸指针保持物理边缘调整。

聚焦手柄后用 `↑` / `↓` 调整 10px，`Shift` 或 `PageUp` / `PageDown` 调整 50px，`Home` 缩到 0；左右手柄也支持 `←` / `→`。可通过 `resizeTrigger` 或 `resizeTriggerIcon` 定制各个方向伸缩杆的内容。

<demo src="./__demos__/ResizeBoxCustom.zh-CN.tsx"></demo>
