## API

从 `@cedar-design/ui-react/resize-box` 导入 `ResizeBox`、`ResizeBoxProps`、`ResizeBoxDirection` 和 `ResizeBoxInstance`。样式入口为 `@cedar-design/ui-react/resize-box/style`。

### ResizeBox Props

手柄获焦时，按方向键以 `10px` 步长调整，按住 `Shift` 配合方向键（或 `PageUp` / `PageDown`）时步长为 `50px`，按 `Home` 设为 `0`。手柄使用 `spinbutton` 语义并提供当前数值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `width` | 用 CSS 像素受控设置宽度（非负有限数值），需配合回调应用请求的值；省略时该轴尺寸由组件内部调整 | `number` | `-` |
| `height` | 用 CSS 像素受控设置高度（非负有限数值），需配合回调应用请求的值；省略时该轴尺寸由组件内部调整 | `number` | `-` |
| `component` | 根元素标签名 | `string` | `'div'` |
| `directions` | 启用的物理拖动边（可选 `'left' \| 'right' \| 'top' \| 'bottom'`）；传入空数组时隐藏所有手柄 | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `['right']` |

### ResizeBox Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 容器内部内容 |
| `resizeTrigger` | `(direction: ResizeBoxDirection) => ReactNode` | 定制每个拖动手柄的完整内容，函数接收当前物理拖动边 |
| `resizeTriggerIcon` | `(direction: ResizeBoxDirection) => ReactNode` | 定制默认手柄中的图标内容，函数接收当前物理拖动边（未提供 `resizeTrigger` 时生效） |

### ResizeBox Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onWidthChange` | `(width: number) => void` | 接收拖动或键盘操作请求的宽度（单位 `px`） |
| `onHeightChange` | `(height: number) => void` | 接收拖动或键盘操作请求的高度（单位 `px`） |
| `onMovingStart` | `(event: MouseEvent) => void` | 开始拖动调整尺寸时触发 |
| `onMoving` | `(size: { width: number; height: number }, event: MouseEvent) => void` | 拖动期间持续报告当前请求的宽高与原生鼠标事件 |
| `onMovingEnd` | `(event: MouseEvent) => void` | 拖动结束或取消时触发 |

### ResizeBox Methods

`ref`（类型 `ResizeBoxInstance`）指向根 `HTMLElement`。

## Types

```ts
import {
  ResizeBox,
  type ResizeBoxDirection,
  type ResizeBoxInstance,
  type ResizeBoxProps,
} from '@cedar-design/ui-react'
```

```ts
export type ResizeBoxInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-resize-box-trigger-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-resize-box-trigger-icon-font-size` | `12px` | `font-size`, `margin` |
| `--c-resize-box-trigger-icon-color` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-resize-box-trigger-background-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
