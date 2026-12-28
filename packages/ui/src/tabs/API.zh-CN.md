## API

从 `@cedar-design/ui-react/tabs` 导入 `Tabs`、`TabPane`、`TabNav`、`TabsNavs`、`TabItem`、`TabsItems` 及相关类型（子组件同样挂载在 `Tabs.TabPane`、`Tabs.TabNav`、`Tabs.TabsNavs`、`Tabs.TabItem`、`Tabs.TabsItems` 上）。按需样式入口为 `@cedar-design/ui-react/tabs/style`。

外层原生 `fieldset` 处于禁用状态时，会阻止页签切换与编辑操作，并丢弃在禁用期间结束的触摸滑动手势。

### Tabs Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控激活页签标识（`TabsName = string \| number`）。 | `TabsName` | `-` |
| `defaultValue` | 非受控模式下的初始激活页签标识。 | `TabsName` | `-` |
| `variant` | 页签外观风格。 | `'line' \| 'card' \| 'outline' \| 'plain' \| 'capsule' \| 'enclosed'` | `'line'` |
| `size` | 页签尺寸；未设置时继承全局配置。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `-` |
| `orientation` | 页签栏排列方向（横向或纵向）。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `indicatorPosition` | 选中指示条所处边缘位置。 | `'normal' \| 'reverse'` | `'normal'` |
| `activationMode` | 键盘焦点激活模式。`automatic` 在键盘焦点到达目标页签后自动切换选中项；`manual` 仅移动焦点，需按确认键激活。调用方可在按键事件上调用 `preventDefault()` 取消默认键盘处理。 | `'automatic' \| 'manual'` | `'automatic'` |
| `trigger` | 指针切换触发方式（点击或悬停）。 | `'click' \| 'hover'` | `'click'` |
| `tabListAriaLabel` | 页签列表（`role="tablist"`）的无障碍标签名称，用于说明选项卡列表用途。 | `string` | `-` |
| `justify` | 是否让页签项在可用空间内均匀分布。 | `boolean` | `false` |
| `scrollPosition` | 激活页签在可滚动导航栏中的对齐位置，也支持传入有限数字像素偏移。 | `'auto' \| 'start' \| 'center' \| 'end' \| number` | `'auto'` |
| `scrollButtons` | 是否显示导航滚动翻页按钮；`'auto'` 在溢出时按需显示。 | `boolean \| 'auto'` | `'auto'` |
| `editable` | 是否启用页签关闭与编辑交互，由父组件根据 `onDelete` / `onAdd` 事件更新页签列表。 | `boolean` | `false` |
| `showAddButton` | 是否在导航栏显示添加页签按钮。 | `boolean` | `false` |
| `autoSwitch` | 是否在处理 `onAdd` 添加事件后自动切换到最后一个可用页签。 | `boolean` | `false` |
| `lazyLoad` | 是否仅在页签首次激活时才挂载对应面板内容。 | `boolean` | `false` |
| `destroyOnHide` | 非活动面板隐藏后是否卸载其内容节点。 | `boolean` | `false` |
| `hideContent` | 是否隐藏所有面板内容区（仅渲染页签导航）。 | `boolean` | `false` |
| `animation` | 是否启用面板切换过渡动画。 | `boolean` | `false` |
| `swipeable` | 是否启用面板区触摸滑动切换；起始手指完成横向滑动时会切换到该方向的下一个可用页签。 | `boolean` | `false` |
| `flush` | 取消面板内容区默认内边距；子面板可通过同名属性单独覆盖。 | `boolean` | `false` |
| `itemClass` | 作用于各个面板项的类名。 | `string` | `-` |
| `itemStyle` | 作用于各个面板项的内联样式。 | `CSSProperties` | `-` |
| `itemWrapperClass` | 作用于面板外层包裹容器的类名。 | `string` | `-` |
| `itemWrapperStyle` | 作用于面板外层包裹容器的内联样式。 | `CSSProperties` | `-` |
| `tabClass` | 作用于各个页签导航项的类名。 | `string` | `-` |
| `tabStyle` | 作用于各个页签导航项的内联样式。 | `CSSProperties` | `-` |

### Tabs Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabPane` 声明式组合节点，或分离布局下的 `TabsNavs` 与 `TabsItems` 等子内容。 |

### Tabs Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(name: TabsName) => void` | 请求切换页签时首先触发，报告提议的页签名称。 |
| `onChange` | `(name: TabsName) => void` | 页签切换时在 `onValueChange` 之后触发，报告目标页签名称。 |
| `onTabClick` | `(name: TabsName, event: Event) => void` | 点击页签时触发，另行报告被点击的页签名称与原生事件。 |
| `onAdd` | `(event: Event) => void` | 点击添加按钮时触发。 |
| `onDelete` | `(name: TabsName, event: Event) => void` | 点击或键盘触发页签关闭按钮时触发。 |

### Tabs Methods

`ref`（类型 `TabsInstance`，即 `HTMLDivElement`）指向 `Tabs` 根容器元素。

### TabPane Props

`TabPane`（或 `Tabs.TabPane`）同时声明页签导航项与对应面板内容。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 必填，页签与面板的唯一标识。 | `TabsName` | `-` |
| `disabled` | 是否禁用该页签。 | `boolean` | `false` |
| `closable` | `Tabs` 开启 `editable` 时，该页签是否显示关闭控件。 | `boolean` | `true` |
| `itemVertical` | 页签内图标与标题是否纵向堆叠排列。 | `boolean` | `false` |
| `lazyLoad` | 单独覆盖该面板的按需挂载配置；未传时继承 `Tabs` 的 `lazyLoad`。 | `boolean` | `-` |
| `destroyOnHide` | 单独覆盖该面板隐藏后是否卸载；未传时继承 `Tabs` 的 `destroyOnHide`。 | `boolean` | `-` |
| `flush` | 单独覆盖该面板是否取消默认内边距；未传时继承 `Tabs` 的 `flush`。 | `boolean` | `-` |

### TabPane Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签导航标题内容。 |
| `icon` | `ReactNode` | 页签前置图标节点。 |
| `children` | `ReactNode` | 页签对应的面板内容。 |

### TabPane Methods

`ref`（类型 `TabPaneInstance`，即 `HTMLDivElement`）指向该面板的根 DOM 元素。

### TabNav Props

分离布局下通过相同的 `name` 将 `TabNav`（`Tabs.TabNav`）与 `TabItem`（`Tabs.TabItem`）配对关联。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 必填，页签唯一标识，用于关联同名的 `TabItem`。 | `TabsName` | `-` |
| `disabled` | 是否禁用该页签导航项。 | `boolean` | `false` |
| `closable` | `Tabs` 开启 `editable` 时，该页签是否可关闭。 | `boolean` | `true` |
| `itemVertical` | 页签内图标与标题是否纵向排列。 | `boolean` | `false` |

### TabNav Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页签标题内容。 |
| `icon` | `ReactNode` | 页签前置图标节点。 |
| `children` | `ReactNode` | 自定义页签内部节点内容。 |

### TabNav Methods

`ref`（类型 `TabNavInstance`，即 `HTMLDivElement`）指向页签导航项根 DOM 元素。

### TabItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 必填，面板唯一标识，用于关联同名的 `TabNav`。 | `TabsName` | `-` |
| `lazyLoad` | 单独覆盖该面板的按需挂载配置。 | `boolean` | `-` |
| `destroyOnHide` | 单独覆盖该面板隐藏后是否卸载。 | `boolean` | `-` |
| `flush` | 单独覆盖该面板是否取消默认内边距；未传时继承 `Tabs` 的 `flush`。 | `boolean` | `-` |

### TabItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 面板主体内容。 |

### TabItem Methods

`ref`（类型 `TabItemInstance`，即 `HTMLDivElement`）指向面板根 DOM 元素。

### TabsNavs Slots

`TabsNavs`（`Tabs.TabsNavs`）在分离布局中组织独立的页签导航栏。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabNav` 子节点集合。 |
| `prefix` | `ReactNode` | 导航栏起始处的前缀内容。 |
| `suffix` | `ReactNode` | 导航栏末尾处的后缀内容。 |
| `addIcon` | `ReactNode` | 自定义添加页签按钮图标。 |

### TabsNavs Methods

`TabsNavs` 的 `ref`（类型 `TabsNavsInstance` / `TabsNavsExpose`）暴露以下实例方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `resize` | `() => void` | 重新测量导航栏滚动溢出状态与选中指示条位置。 |

### TabsItems Slots

`TabsItems`（`Tabs.TabsItems`）在分离布局中组织独立的面板容器。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `TabItem` 子节点集合。 |

### TabsItems Methods

`ref`（类型 `TabsItemsInstance`，即 `HTMLDivElement`）指向面板组外层根 DOM 元素。

## Types

```ts
import {
  TabNav,
  TabItem,
  TabPane,
  TabsItems,
  TabsNavs,
  Tabs,
  type TabItemInstance,
  type TabItemProps,
  type TabItemSlots,
  type TabNavInstance,
  type TabNavProps,
  type TabNavSlots,
  type TabPaneInstance,
  type TabPaneProps,
  type TabPaneSlots,
  type TabsActivationMode,
  type TabsEmits,
  type TabsIndicatorPosition,
  type TabsInstance,
  type TabsItemsInstance,
  type TabsItemsProps,
  type TabsItemsSlots,
  type TabsName,
  type TabsNavsExpose,
  type TabsNavsInstance,
  type TabsNavsProps,
  type TabsNavsSlots,
  type TabsProps,
  type TabsScrollPosition,
  type TabsSlots,
  type TabsTrigger,
  type TabsVariant,
} from '@cedar-design/ui-react'
```

```ts
export type TabsName = string | number
export type TabsVariant = "line" | "card" | "outline" | "plain" | "capsule" | "enclosed"
export type TabsTrigger = "click" | "hover"
export type TabsIndicatorPosition = "normal" | "reverse"
export type TabsScrollPosition = "start" | "end" | "center" | "auto" | number
export type TabsActivationMode = "manual" | "automatic"
export type TabPaneSlots = TabNavSlots
export type TabItemSlots = TabsSlots
export type TabsItemsSlots = TabsSlots
export type TabsInstance = HTMLDivElement
export type TabNavInstance = HTMLDivElement
export type TabPaneInstance = HTMLDivElement
export type TabItemInstance = HTMLDivElement
export type TabsItemsInstance = HTMLDivElement
export type TabsNavsInstance = TabsNavsExpose
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-tabs-active-font-weight` | `var(--c-sys-font-weight-semibold)` | `font-weight` |
| `--c-tabs-active-shadow` | `0 1px 3px rgba(0, 0, 0, 0.12)` | `box-shadow` |
| `--c-tabs-animation-duration` | `var(--c-sys-motion-duration-standard)` | `animation` |
| `--c-tabs-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-tabs-border-color` | `var(--c-sys-color-border-default)` | `background`, `border-color` |
| `--c-tabs-border-width` | `var(--c-sys-border-width)` | `border`, `bottom`, `height`, `margin-inline-start` |
| `--c-tabs-capsule-border-radius` | `var(--c-sys-radius-pill)` | `border-radius` |
| `--c-tabs-content-padding` | `var(--c-sys-space-6)` | `padding-block`, `padding-inline-start` |
| `--c-tabs-control-height` | `var(--c-sys-control-height-xs)` | `min-height`, `min-width` |
| `--c-tabs-focus-offset` | `-3px` | 组件样式 |
| `--c-tabs-focus-width` | `2px` | 组件样式 |
| `--c-tabs-group-padding` | `var(--c-sys-space-2)` | `padding` |
| `--c-tabs-header-padding` | `var(--c-sys-space-5)` | `padding-inline` |
| `--c-tabs-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-tabs-icon-gap` | `var(--c-sys-space-3)` | `gap` |
| `--c-tabs-indicator-border-radius` | `1px` | `border-radius` |
| `--c-tabs-indicator-size` | `2px` | `height`, `width` |
| `--c-tabs-muted-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-tabs-nav-gap` | `var(--c-sys-space-2)` | `gap` |
| `--c-tabs-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-tabs-size-lg-tab-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-tabs-size-lg-tab-height` | `var(--c-sys-control-height-lg)` | `min-height` |
| `--c-tabs-size-lg-tab-padding` | `10px var(--c-sys-space-7)` | `padding` |
| `--c-tabs-size-md-tab-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tabs-size-md-tab-height` | `var(--c-sys-control-height-md)` | `min-height` |
| `--c-tabs-size-md-tab-padding` | `var(--c-sys-space-4) var(--c-sys-space-6)` | `padding` |
| `--c-tabs-size-sm-tab-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-tabs-size-sm-tab-height` | `var(--c-sys-control-height-sm)` | `min-height` |
| `--c-tabs-size-sm-tab-padding` | `var(--c-sys-space-3) var(--c-sys-space-5)` | `padding` |
| `--c-tabs-size-xl-tab-font-size` | `var(--c-sys-font-size-xl)` | `font-size` |
| `--c-tabs-size-xl-tab-height` | `var(--c-sys-control-height-xl)` | `min-height` |
| `--c-tabs-size-xl-tab-padding` | `var(--c-sys-space-5) var(--c-sys-space-8)` | `padding` |
| `--c-tabs-size-xs-tab-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tabs-size-xs-tab-height` | `var(--c-sys-control-height-xs)` | `min-height` |
| `--c-tabs-size-xs-tab-padding` | `var(--c-sys-space-2) var(--c-sys-space-4)` | `padding` |
| `--c-tabs-tab-gap` | `var(--c-sys-space-2)` | `gap`, `margin-inline-start` |
| `--c-tabs-title-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-tabs-title-text-color-active` | `var(--c-sys-color-content-accent)` | `background`, `color` |
| `--c-tabs-title-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-tabs-touch-target` | `var(--c-sys-control-touch-target)` | `min-height`, `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-tabs-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
