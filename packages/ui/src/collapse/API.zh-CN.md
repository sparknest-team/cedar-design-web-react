## API

从 `@cedar-design/ui-react/collapse` 导入 `Collapse`、`CollapseItem` 及相关类型，从 `@cedar-design/ui-react/collapse/style` 导入样式。

### Collapse Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控当前展开面板的 `name` 数组。 | `CollapseActiveNames`（`(string \| number)[]`） | - |
| `defaultValue` | 非受控初始展开面板的 `name` 数组。 | `CollapseActiveNames` | `[]` |
| `accordion` | 手风琴模式，启用后同时最多展开一项。 | `boolean` | `false` |
| `destroyOnHide` | 收起过渡动画完成后是否卸载子面板内容；也可在单个 `CollapseItem` 上单独设置覆盖。 | `boolean` | `false` |
| `showExpandIcon` | 是否统一显示展开箭头图标；单项显式配置优先。 | `boolean` | - |
| `expandIconPosition` | 展开图标在标题栏中的位置。 | `'left' \| 'right'` | `'left'` |
| `bordered` | 是否显示外边框。 | `boolean` | `true` |
| `divider` | 是否显示面板项之间的分隔线。 | `boolean` | `true` |
| `offset` | 是否为已展开的面板项增加上下间距偏移。 | `boolean` | `false` |
| `flush` | 取消面板内容区内边距（保留标题栏内边距）；也可在单个 `CollapseItem` 上单独设置覆盖。 | `boolean` | `false` |

### Collapse Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Collapse.Item`（`CollapseItem`）子面板列表。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | 组级别的自定义展开图标渲染函数；单项上的 `expandIcon` 优先级高于组级配置。 |

### Collapse Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(names: CollapseActiveNames) => void` | 面板展开项切换时先调用，报告本次提议的展开 `name` 数组。 |
| `onChange` | `(names: CollapseActiveNames, event: Event) => void` | 紧随 `onValueChange` 调用，报告同一提议的展开数组及触发该变更的原生事件。 |

### Collapse Methods

通过 `ref`（类型 `CollapseInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| 'inverse'; skipDisabled?: boolean }) => void` | 批量展开（`true`）、全部收起（`false`）或反选（`'inverse'`）面板；`skipDisabled` 为 `true` 时保留禁用项当前状态。该方法基于当前配置执行，在手风琴模式（`accordion={true}`）下不执行操作。 |

### CollapseItem Props

可通过 `Collapse.Item` 或 `CollapseItem` 声明单个折叠面板项。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 面板项在当前 `Collapse` 内的唯一标识。 | `string \| number`（必填） | - |
| `headingLevel` | 为面板标题赋予 `1` 至 `6` 级原生标题语义。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `region` | 是否将展开内容区域声明为带可访问名称的区域地标（`role="region"`）。 | `boolean` | `true` |
| `disabled` | 是否禁用当前面板项的标题切换激活。 | `boolean` | `false` |
| `showExpandIcon` | 当前面板项是否显示展开图标。 | `boolean` | `true` |
| `destroyOnHide` | 当前面板项收起过渡完成后是否卸载面板内容。 | `boolean` | `false` |
| `flush` | 单独覆盖当前面板项是否取消内容区内边距；未传时继承 `Collapse` 的 `flush`。 | `boolean` | - |

### CollapseItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板头部标题内容。 |
| `extra` | `ReactNode` | 标题栏右侧独立于标题切换触发的操作内容。 |
| `children` | `ReactNode` | 折叠面板展开后显示的主体内容。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | 当前面板项专属的展开图标渲染函数，优先于 `Collapse` 上的 `expandIcon`。 |

### CollapseItem Methods

`ref`（类型 `CollapseItemInstance`，即 `HTMLDivElement`）指向单个折叠面板项根 `div` 元素。

## Types

```ts
import {
  CollapseItem,
  Collapse,
  type CollapseActiveNames,
  type CollapseExpandIconPosition,
  type CollapseExpandIconSlotProps,
  type CollapseInstance,
  type CollapseItemInstance,
  type CollapseItemProps,
  type CollapseItemSlots,
  type CollapseName,
  type CollapseProps,
  type CollapseSlots,
  type CollapseToggleAllOptions,
} from '@cedar-design/ui-react'
```

```ts
export type CollapseName = string | number
export type CollapseActiveNames = CollapseName[]
export type CollapseExpandIconPosition = "left" | "right"
export type CollapseItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-collapse-border-color` | `var(--c-sys-surface-card-border-color)` | `border` |
| `--c-collapse-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-collapse-border-width` | `var(--c-sys-surface-card-border-width)` | `border`, `margin-top` |
| `--c-collapse-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-collapse-content-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-collapse-content-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-collapse-content-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-collapse-content-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-collapse-content-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-collapse-expand-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-collapse-expand-icon-active-transform` | `rotate(90deg)` | `transform` |
| `--c-collapse-expand-icon-right-active-transform` | `rotate(-90deg)` | `transform` |
| `--c-collapse-expand-icon-right-transform` | `rotate(0deg)` | `transform` |
| `--c-collapse-expand-icon-size` | `14px` | `font-size` |
| `--c-collapse-expand-icon-spacing-text` | `5px` | `gap` |
| `--c-collapse-expand-icon-transform` | `rotate(0deg)` | `transform` |
| `--c-collapse-color-focus` | `currentColor` | 组件样式 |
| `--c-collapse-focus-offset` | `-2px` | 组件样式 |
| `--c-collapse-focus-width` | `2px` | 组件样式 |
| `--c-collapse-item-border-color` | `var(--c-sys-color-border-default)` | `border-bottom` |
| `--c-collapse-item-border-width` | `var(--c-sys-border-width)` | `border-bottom` |
| `--c-collapse-item-margin-top` | `var(--c-sys-space-4)` | `margin-top` |
| `--c-collapse-line-height` | `1.5715` | `line-height` |
| `--c-collapse-motion-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-collapse-motion-easing` | `var(--c-transition-timing-function-standard)` | `transition` |
| `--c-collapse-title-background-color` | `var(--c-sys-color-surface-default)` | `background`, `background-color` |
| `--c-collapse-title-background-color-active` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-collapse-title-background-color-disabled` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-collapse-title-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-collapse-title-font-weight-active` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-collapse-title-line-height` | `24px` | `line-height` |
| `--c-collapse-title-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-collapse-title-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-collapse-title-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-collapse-title-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-collapse-border-color: var(--c-sys-surface-card-border-color);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 颜色

Collapse 的公开颜色变量使用 system 语义作为默认值，Cedar 与 Maple 保持一致：

| 变量 | 默认语义 |
| --- | --- |
| `--c-collapse-border-color` | `--c-sys-color-border-default` |
| `--c-collapse-title-background-color` | `--c-sys-color-surface-default` |
| `--c-collapse-title-background-color-active` | `--c-sys-color-surface-default` |
| `--c-collapse-title-background-color-disabled` | `--c-sys-color-surface-default` |
| `--c-collapse-title-text-color` | `--c-sys-color-content-primary` |
| `--c-collapse-title-text-color-disabled` | `--c-sys-color-content-disabled` |
| `--c-collapse-content-text-color` | `--c-sys-color-content-primary` |
| `--c-collapse-content-text-color-disabled` | `--c-sys-color-content-disabled` |
| `--c-collapse-content-background-color` | `--c-sys-color-surface-muted` |
| `--c-collapse-expand-icon` | `var(--c-sys-color-content-secondary)` |
| `--c-collapse-item-border-color` | `--c-sys-color-border-default` |

#### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
