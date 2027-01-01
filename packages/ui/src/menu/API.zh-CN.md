## API

从 `@cedar-design/ui-react/menu` 导入 `Menu`、`MenuOption`、`MenuProps`、`MenuInstance`。按需样式入口为 `@cedar-design/ui-react/menu/style`。

### Menu Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `options` | 提供菜单项（`type: 'item'`）、分组（`'group'`）或分隔线（`'divider'`）数据记录。 | `MenuOptionData[]` | `[]` |
| `fieldNames` | 将业务数据字段映射为标签、值、子项及禁用字段。 | `MenuFieldNames`（`{ label?, value?, children?, disabled? }`） | - |
| `value` | 受控当前选中的菜单项值。 | `MenuValue` | - |
| `defaultValue` | 非受控初始选中的菜单项值。 | `MenuValue` | - |
| `submenuTrigger` | 子菜单的展开触发方式（点击或悬停）。 | `'click' \| 'hover'` | `'hover'` |
| `hideOnSelect` | 选中菜单项后是否自动关闭菜单。若在选择回调中关闭并重新打开菜单，新打开的菜单会保持可见。 | `boolean` | `true` |
| `size` | 菜单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | 是否禁用整个菜单交互。 | `boolean` | `false` |
| `reference` | 指定外部元素或选择器作为菜单触发锚点。 | `MenuReference`（`HTMLElement \| SVGElement \| string`） | - |
| `trigger` | 菜单触发方式，支持点击（`'click'`）、悬停（`'hover'`）或右键菜单（`'contextMenu'`）等。 | `TriggerEvent \| TriggerEvent[]` | `'click'` |
| `open` | 受控控制菜单弹层的展开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始展开状态。 | `boolean` | `false` |
| `placement` | 菜单弹层相对于触发点的弹出方位。 | `MenuPlacement` | `'bottom'` |
| `strategy` | 弹层定位策略。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | 菜单弹层挂载容器；传 `false` 原地挂载。 | `PopupContainer`（`string \| HTMLElement \| false`） | - |
| `popupClass` | 菜单弹层附加类名。 | `PopupClassValue` | - |
| `offsetX` | 菜单弹层水平坐标偏移量。 | `number \| string` | `0` |
| `offsetY` | 菜单弹层垂直坐标偏移量。 | `number \| string` | `0` |
| `popupMaxHeight` | 限制菜单面板最大高度（开启默认高度上限或指定像素值）；高度受限时菜单面板内部可滚动。 | `boolean \| number` | `true` |
| `elevation` | 菜单面板阴影层级。 | `boolean \| number` | `true` |
| `unmountOnClose` | 关闭后是否卸载菜单弹层内容。 | `boolean` | `true` |
| `closeOnClickReference` | 点击触发锚点时是否切换关闭已打开的菜单。 | `boolean` | `true` |
| `autoFitPopupWidth` | 是否使弹层宽度自动匹配触发元素宽度。 | `boolean` | `false` |
| `mouseEnterDelay` | 悬停打开菜单的延迟毫秒数。 | `number` | `100` |
| `mouseLeaveDelay` | 指针离开后关闭菜单的延迟毫秒数。 | `number` | `100` |
| `cover` | 弹层是否覆盖在触发锚点之上。 | `boolean` | `false` |
| `alignPoint` | 是否跟随指针点击坐标定位（常配合右键菜单使用）。 | `boolean` | `false` |

### Menu Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为菜单触发点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发点渲染函数；自定义触发点应保留回调中 `scope.bindReference(...)` 提供的绑定属性。 |
| `optionLabel` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | 根据 `{ option, active, level }`（原始选项、选中状态与嵌套层级）自定义选项标签。 |
| `optionIcon` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | 根据 `{ option, active, level }` 自定义选项前置图标。 |
| `optionExtra` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | 根据 `{ option, active, level }` 自定义选项右侧附加内容。 |
| `content` | `ReactNode` | 自定义菜单正文内容（可组合独立 `MenuOption`）。 |
| `footer` | `ReactNode` | 自定义菜单底部页脚内容。 |
| `empty` | `ReactNode` | 无可用菜单项时的自定义空态内容。 |

### Menu Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(value: MenuValue) => void` | 选中值变化时触发；选择菜单项时会先触发 `onChange`，再触发 `onSelect`。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 选中某个菜单项时触发，接收选中值、原始选项对象和鼠标事件（在 `onChange` 之后触发）。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单展开或收起请求变化时触发。 |
| `onOpen` | `() => void` | 菜单开始展开时触发。 |
| `onOpened` | `() => void` | 菜单展开过渡完成时触发。 |
| `onClose` | `() => void` | 菜单开始关闭时触发。 |
| `onClosed` | `() => void` | 菜单关闭过渡完成时触发。 |
| `onKeyEscape` | `() => void` | 打开状态下按下 `Escape` 键时触发。 |

### Menu Methods

通过 `ref` 获取 `MenuInstance`；除下列方法外，还可通过保存的实例读取只读属性 `computedOpen`（查询菜单当前是否打开）、`menu`（底层 `TriggerInstance | null`）和 `panel`（面板 `HTMLDivElement | null`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开菜单。 |
| `close` | `() => void` | 命令式关闭菜单。 |
| `resize` | `() => void` | 重新测量并更新菜单弹层定位与最大高度。 |
| `focusReference` | `() => void` | 将焦点移回菜单触发锚点元素。 |
| `setReference` | `(reference?: MenuReference) => void` | 动态替换外部触发锚点元素。 |

### MenuOption Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 当前独立菜单选项的标识值。 | `MenuValue` | - |
| `disabled` | 是否禁用当前菜单选项。 | `boolean` | `false` |
| `highlight` | 是否强制以高亮激活态展示当前选项。 | `boolean` | `false` |
| `ripple` | 点击时是否显示水波纹反馈。 | `boolean` | `true` |
| `option` | 关联的原始菜单项数据记录。 | `MenuOptionData` | - |
| `childrenTrigger` | 当前选项是否作为子菜单展开触发项（为 `true` 时点击不直接触发叶节点选中）。 | `boolean` | `false` |
| `uninjectContext` | 是否脱离外层 `Menu` 的选中上下文独立渲染。 | `boolean` | `false` |

### MenuOption Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | 菜单项主文案（未提供 `children` 时使用）。 |
| `children` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | 菜单项自定义主体内容（优先级高于 `label`）。 |
| `icon` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | 菜单项前置图标内容。 |
| `suffix` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | 菜单项尾部附加内容。 |

### MenuOption Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击菜单项时触发；在回调中调用 `event.preventDefault()` 可阻止外层 `Menu` 将该项设为选中。 |

### MenuOption Methods

`MenuOptionInstance` 继承自原生 `HTMLButtonElement`，暴露只读属性 `root`（按钮元素）、`isFocusing`（焦点状态）与 `optionSelected`（选中状态），并提供以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 触发选项点击处理（含禁用拦截、`onClick` 调用及默认行为判断）。 |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | 直接向所属 `Menu` 提交当前选项的选中操作。 |

## Types

```ts
import {
  MenuOption,
  Menu,
  type MenuContent,
  type MenuFieldNames,
  type MenuInstance,
  type MenuOptionData,
  type MenuOptionInstance,
  type MenuOptionLabel,
  type MenuOptionProps,
  type MenuOptionSlots,
  type MenuPlacement,
  type MenuProps,
  type MenuReference,
  type MenuSize,
  type MenuSlots,
  type MenuStrategy,
  type MenuValue,
} from '@cedar-design/ui-react'
```

```ts
export type MenuPlacement = TriggerPlacement
export type MenuReference = TriggerReference
export type MenuSize = ComponentSize
export type MenuStrategy = NonNullable<TriggerProps["strategy"]>
export type MenuValue = string | number | boolean | object | undefined
export type MenuContent = ReactNode | ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)
export type MenuOptionLabel = MenuContent
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-menu-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-menu-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-menu-border-color` | `var(--c-sys-color-fill-default)` | `background-color`, `border`, `border-top` |
| `--c-menu-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-menu-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-menu-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-menu-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-menu-group-title-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-menu-group-title-height` | `var(--c-size-5)` | `line-height` |
| `--c-menu-group-title-margin-top` | `var(--c-sys-space-4)` | `margin-top` |
| `--c-menu-group-title-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-menu-group-title-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-menu-max-height` | `var(--c-size-50)` | `max-height` |
| `--c-menu-option-background-color` | `transparent` | `background-color` |
| `--c-menu-option-background-color-disabled` | `transparent` | `background-color` |
| `--c-menu-option-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-menu-option-background-color-selected` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-menu-option-background-color-selected-hover` | `var(--c-menu-option-background-color-selected)` | `background-color` |
| `--c-menu-option-font-weight-selected` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-menu-option-height` | `var(--c-size-9)` | `line-height` |
| `--c-menu-option-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-menu-option-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-menu-option-suffix-icon-margin-left` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-menu-option-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-menu-option-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-menu-option-text-color-hover` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-menu-option-text-color-selected` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-menu-padding-vertical` | `var(--c-sys-space-2)` | `margin`, `margin-top`, `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-menu-border-color: var(--c-sys-color-fill-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 选项状态颜色

通过 `--c-menu-option-background-color-selected` 设置选中背景，`--c-menu-option-background-color-selected-hover` 设置选中后的悬停背景。禁用样式优先于选中、悬停和聚焦样式。
