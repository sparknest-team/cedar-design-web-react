## API

通过 `@cedar-design/ui-react/split` 导入 `Split` 及 `SplitProps`、`SplitInstance`、`splitProps`，并加载 `@cedar-design/ui-react/split/style` 使用组件样式。

### Split Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `component` | 根容器渲染的 HTML 标签名。 | `string` | `'div'` |
| `orientation` | 面板分割方向。`'horizontal'` 为左右排列；`'vertical'` 将第一个面板放在第二个面板上方。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | 受控设置首个面板的尺寸，支持比例（`0` 至 `1`）、百分比字符串或像素字符串（如 `'240px'`）。比例或百分比输入在变更时发出比例数字，像素输入发出像素字符串。 | `number \| string` | - |
| `defaultSize` | 非受控模式下首个面板的初始尺寸，默认比例为 `0.5`。 | `number \| string` | `0.5` |
| `min` | 首个面板的最小尺寸限制。支持与 `max`、`size` 混用比例和像素，容器尺寸变化后会重新计算合法边界。 | `number \| string` | - |
| `max` | 首个面板的最大尺寸限制。支持与 `min`、`size` 混用比例和像素，容器尺寸变化后会重新计算合法边界。 | `number \| string` | - |
| `disabled` | 是否禁用拖拽和键盘调整（禁用时不渲染分隔条）。 | `boolean` | `false` |
| `ariaLabel` | 分隔条（`role="separator"`）的可访问名称；省略时使用当前语言环境的默认文案。聚焦分隔条后，方向键每次调整 `10px`，按住 `Shift` 每次调整 `50px`，`Home` 和 `End` 分别移至最小与最大边界。 | `string` | - |

### Split Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `first` | `ReactNode` | 第一个面板的 React 内容。 |
| `second` | `ReactNode` | 第二个面板的 React 内容。 |
| `resizeTrigger` | `ReactNode` | 自定义整个拖拽分隔手柄的内容。 |
| `resizeTriggerIcon` | `ReactNode` | 保留默认手柄结构，仅替换分隔条内的图标内容。 |

### Split Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSizeChange` | `(size: number \| string) => void` | 首个面板尺寸变化时触发。当前尺寸为像素格式时传入像素字符串（如 `'200px'`），为比例或百分比格式时传入比例数值。 |
| `onMoveStart` | `(event: MouseEvent) => void` | 开始拖拽分隔条时触发。 |
| `onMoving` | `(event: MouseEvent) => void` | 拖拽分隔条移动过程中持续触发。 |
| `onMoveEnd` | `(event: MouseEvent) => void` | 拖拽分隔条结束时触发。 |

### Split Methods

`ref`（类型为 `SplitInstance`）指向由 `component` 渲染的根 `HTMLElement` 元素。

## Types

```ts
import {
  Split,
  type SplitInstance,
  type SplitProps,
} from '@cedar-design/ui-react'
```

```ts
export type SplitInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-split-trigger-background-color` | `var(--c-color-neutral-3)` | `background-color` |
| `--c-split-trigger-icon-font-size` | `12px` | `font-size`, `margin` |
| `--c-split-trigger-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-split-trigger-icon-wrapper-size` | `6px` | `height`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-split-trigger-icon-font-size: 12px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
