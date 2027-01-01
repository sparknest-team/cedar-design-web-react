## API

从 `@cedar-design/ui-react/nav-menu` 导入 `NavMenu`、`NavMenuItem`、`NavMenuProps`、`NavMenuInstance`。按需样式入口为 `@cedar-design/ui-react/nav-menu/style`。

保存下来的菜单（`NavMenu`）和业务入口（`NavMenuItem`）实例句柄始终读取最新已提交的属性配置；在 React `Activity` 隐藏组件期间或组件卸载后调用实例方法不会产生效果。

### NavMenu Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `activeItem` | 受控控制哪个 `NavMenu.Item` 业务入口处于激活状态。当前激活入口、入口内的选中值和面板展开状态各自独立。 | `NavMenuKey \| null` | - |
| `defaultActiveItem` | 非受控初始激活的业务入口键值。 | `NavMenuKey \| null` | `null` |
| `mode` | 导航菜单布局方向（纵向或横向）。 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `size` | 菜单尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | 是否禁用整个导航菜单及内部入口。 | `boolean` | `false` |
| `options` | 树形菜单选项数据（支持普通项 `'item'`、分组 `'group'` 和分隔线 `'divider'`）。 | `NavMenuOption[]` | `[]` |
| `fieldNames` | 将业务数据字段映射为标识、标签、子项及禁用字段。 | `NavMenuFieldNames`（`{ key?, label?, children?, disabled? }`） | - |
| `value` | 受控控制已选中的末级菜单项键值。 | `NavMenuKey \| null` | - |
| `defaultValue` | 非受控初始选中的末级菜单项键值。 | `NavMenuKey \| null` | `null` |
| `expandedKeys` | 独立于选中值受控管理展开的子菜单键值列表。 | `NavMenuKey[]` | - |
| `defaultExpandedKeys` | 非受控初始展开的子菜单键值列表。 | `NavMenuKey[]` | `[]` |
| `defaultExpandAll` | 初始渲染时是否默认展开全部子菜单节点。 | `boolean` | `false` |
| `autoExpandSelected` | 选中深层菜单项时是否自动展开其祖先路径。 | `boolean` | `true` |
| `accordion` | 是否开启手风琴模式（同级仅保留一个展开分支）。 | `boolean` | `false` |
| `responsive` | 横向模式下空间不足时，是否自动将超出项收纳到“更多”溢出入口。 | `boolean` | `true` |
| `overflowLabel` | 横向溢出收纳入口的自定义展示文案。 | `string` | - |
| `collapsed` | 受控控制纵向导航折叠状态；未显式传入时可自动跟随外层 `Layout.Sider` 侧栏折叠状态。 | `boolean` | - |
| `defaultCollapsed` | 非受控初始纵向折叠状态。 | `boolean` | `false` |
| `indent` | 纵向树形子菜单每层缩进像素值。 | `number` | `24` |
| `rootIndent` | 纵向根节点基础内边距像素值。 | `number` | `12` |
| `collapsedWidth` | 纵向折叠态下的导航宽度（像素）。 | `number` | `56` |
| `iconSize` | 菜单图标尺寸（像素）。 | `number` | `20` |
| `nodeProps` | 根据节点渲染上下文 `{ option, active, expanded, level }` 为选项节点注入原生 DOM 属性。 | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => HTMLAttributes<HTMLDivElement>` | - |
| `popupContainer` | 折叠态、横向子菜单及内部入口弹层的默认挂载容器。 | `PopupContainer`（`string \| HTMLElement \| false`） | - |
| `popupClass` | 弹层附加样式类名。 | `string` | - |

### NavMenu Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 通过 `NavMenu.Item`（`NavMenuItem`）声明顶层业务入口列表。 |
| `renderLabel` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点标签。 |
| `renderIcon` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点图标。 |
| `renderExtra` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点尾部附加内容。 |

### NavMenu Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | 激活的 `NavMenu.Item` 业务入口变化时触发。 |
| `onChange` | `(key: NavMenuKey) => void` | 选中的树形末级菜单项键值变化时触发。 |
| `onSelect` | `(key: NavMenuKey, option: NavMenuOption, event: Event) => void` | 选中树形菜单项时触发，接收键值、原始选项对象和触发事件。 |
| `onExpandedKeysChange` | `(keys: NavMenuKey[]) => void` | 展开的子菜单键值集合变化时触发。 |
| `onCollapsedChange` | `(collapsed: boolean) => void` | 纵向折叠状态变化时触发。 |

### NavMenu Methods

通过 `ref`（类型 `NavMenuInstance` / `NavMenuExpose`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭当前打开的浮层子菜单或业务入口面板。 |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | 命令式切换激活的 `NavMenu.Item` 业务入口。 |
| `resize` | `() => void` | 重新测量容器尺寸并刷新横向响应式溢出收纳计算。 |
| `showOption` | `(key?: NavMenuKey \| null) => void` | 展开通往指定菜单项键值的全部祖先分支以使其可见。 |
| `scrollTo` | `(key?: NavMenuKey \| null) => Promise<void>` | 展开祖先路径并将目标项按最近可见对齐（`nearest`）滚动到视口内；并发调用时只有当前最新有效请求会执行滚动。 |
| `setCollapsed` | `(collapsed: boolean) => void` | 命令式设置纵向折叠状态。 |

### NavMenuItem Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 业务入口唯一标识，用于与外层 `NavMenu` 的 `activeItem` 关联。 | `NavMenuKey` | - |
| `value` | 入口内选项树的受控选中值。 | `NavMenuKey \| null` | - |
| `defaultValue` | 入口内选项树的非受控初始选中值。 | `NavMenuKey \| null` | `null` |
| `options` | 入口下拉面板内渲染的树形选项数据。 | `NavMenuOption[]` | `[]` |
| `fieldNames` | 入口内 `options` 的字段映射配置。 | `NavMenuFieldNames` | - |
| `optionsMode` | 入口弹层内选项菜单的排列方向。 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `open` | 受控控制入口面板的展开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始面板展开状态。 | `boolean` | `false` |
| `hideOnSelect` | 在入口面板内完成选中后是否自动收起面板。 | `boolean` | `true` |
| `highlight` | 是否对入口触发项应用视觉高亮强调。 | `boolean` | - |
| `disabled` | 是否禁用当前业务入口（未设置时继承外层 `NavMenu` 的 `disabled`）。 | `boolean` | - |
| `unmountOnClose` | 面板关闭后是否卸载内部 DOM（默认保留面板内容）。 | `boolean` | `false` |
| `popupLayout` | 入口弹层的空间布局形态（常规下拉、通栏宽、通栏高或全屏填充）。 | `'dropdown' \| 'full-width' \| 'full-height' \| 'full'` | `'dropdown'` |
| `placement` | 入口弹层相对触发项的弹出方位。 | `TriggerProps['placement']` | `'bottom-start'` |
| `trigger` | 入口弹层的打开触发方式。 | `TriggerProps['trigger']` | `'click'` |
| `popupContainer` | 入口弹层挂载位置（默认继承外层 `NavMenu`）。 | `TriggerProps['popupContainer']` | - |
| `popupClass` | 入口弹层附加类名。 | `string` | - |
| `popupStyle` | 入口弹层内联样式。 | `CSSProperties` | - |

### NavMenuItem Slots

`NavMenuItemSlotProps` 提供 `{ value, selectedOption, active, open, select, close }`，便于自定义业务面板内部读取状态并提交选择或收起面板。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode)` | 业务入口触发按钮展示文案（未提供 `children` 时使用）。 |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | 业务入口触发区自定义内容或作用域渲染函数。 |
| `content` | `ReactNode \| ((scope: NavMenuItemSlotProps) => ReactNode)` | 自定义入口弹出业务面板内容或作用域渲染函数。 |
| `renderOptionLabel` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 自定义入口面板内 `options` 节点的标签渲染。 |
| `renderOptionIcon` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 自定义入口面板内 `options` 节点的图标渲染。 |
| `renderOptionExtra` | `(context: { option: NavMenuOption; active: boolean; expanded: boolean; level: number }) => ReactNode` | 自定义入口面板内 `options` 节点的附加内容渲染。 |

### NavMenuItem Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(key: NavMenuKey \| null) => void` | 观察入口建议更新的选中键值。 |
| `onSelect` | `(key: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | 入口内发生选择时触发，接收选中的键、对应的原始选项（存在时）和触发事件。 |
| `onOpenChange` | `(open: boolean) => void` | 入口弹层展开状态变化时触发。 |

### NavMenuItem Methods

通过入口 `ref`（类型 `NavMenuItemInstance` / `NavMenuItemExpose`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | 命令式选中指定键值（传 `null` 清空），并在启用 `hideOnSelect` 时收起面板。 |
| `close` | `() => void` | 命令式关闭当前业务入口面板。 |
| `setOpen` | `(open: boolean) => void` | 命令式设置当前业务入口面板的展开或收起状态。 |

## Types

```ts
import {
  NavMenu,
  NavMenuItem,
  type NavMenuContent,
  type NavMenuExpose,
  type NavMenuFieldNames,
  type NavMenuInstance,
  type NavMenuItemExpose,
  type NavMenuItemInstance,
  type NavMenuItemProps,
  type NavMenuItemSlotProps,
  type NavMenuKey,
  type NavMenuOption,
  type NavMenuProps,
} from '@cedar-design/ui-react'
```

普通菜单项（`type: 'item'` 或省略 `type`）必须提供唯一且稳定的 `key`（配置 `fieldNames` 时读取映射后的键字段），数字 `0` 也是合法键值；分组（`'group'`）与分隔线（`'divider'`）可省略 `key`，但在列表会动态重排时仍建议显式提供。重复 `key` 或普通项缺失 `key` 会直接抛出错误，以避免选中路径歧义。`show: false` 的节点及其子树不会渲染；禁用分支会向下传递禁用状态。含 `children` 的普通分支项触发时负责展开或收起，末级叶节点触发时负责执行选中。

## 阅读方向与键盘交互

`NavMenu` 自动继承显式 `dir` 或最近的 DOM `dir` 容器方向，并支持运行时动态切换。横向菜单（`mode="horizontal"`）中，`ArrowLeft` / `ArrowRight` 按当前阅读方向移动焦点；纵向 `ArrowUp` / `ArrowDown` 焦点顺序不反转。RTL 方向下，`ArrowLeft` 展开或进入子菜单，`ArrowRight` 收起或返回父级菜单项（LTR 方向相反）；按下 `Escape` 会关闭当前浮层并将焦点归还至触发项。

数据驱动菜单的嵌套子菜单浮层优先向阅读结束侧（inline-end）展开，视口空间不足时自动翻转避让，并继承来源容器的作用域。`NavMenu.Item`（`NavMenuItem`）上显式指定的物理方位 `placement` 保持物理左右原意。切换阅读方向不会改变当前选中项，也不会清空内部筛选状态。

## CSS Variables

菜单与子菜单使用同一组主题变量。`--c-nav-menu-light-background-color` 控制背景，`--c-nav-menu-light-item-background-color-hover` 控制悬停背景，选中和禁用状态使用表中对应变量。名称带 `light` 的变量在亮色和暗色主题中均生效；使用 ThemeProvider 可为局部菜单和其弹层设置主题与覆盖值。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-nav-menu-arrow-size` | `12px` | `width` |
| `--c-nav-menu-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-nav-menu-content-gap` | `8px` | `gap`, `margin`, `padding` |
| `--c-nav-menu-content-padding` | `12px` | `padding` |
| `--c-nav-menu-divider-color` | `var(--c-sys-color-border-default)` | `background`, `border` |
| `--c-nav-menu-divider-width` | `1px` | `border`, `height`, `width` |
| `--c-nav-menu-focus-offset` | `-2px` | `outline-offset` |
| `--c-nav-menu-focus-width` | `2px` | 组件样式 |
| `--c-nav-menu-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-nav-menu-icon-size` | `20px` | `font-size` |
| `--c-nav-menu-light-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-nav-menu-light-item-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-nav-menu-light-item-background-color-selected` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-nav-menu-light-item-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-nav-menu-light-item-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-nav-menu-light-item-text-color-selected` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-nav-menu-motion-duration` | `150ms` | `transition` |
| `--c-nav-menu-panel-width` | `min(400px, 100vw)` | 组件样式 |
| `--c-nav-menu-popup-max-height` | `320px` | `max-height` |
| `--c-nav-menu-popup-min-width` | `180px` | `min-width` |
| `--c-nav-menu-popup-shadow` | `0 6px 24px rgba(0, 0, 0, 0.12)` | `box-shadow` |
| `--c-nav-menu-row-height` | `40px` | `min-height` |
| `--c-nav-menu-row-height-lg` | `48px` | `min-height` |
| `--c-nav-menu-row-height-sm` | `32px` | `min-height` |
| `--c-nav-menu-row-height-xl` | `56px` | `min-height` |
| `--c-nav-menu-row-height-xs` | `28px` | `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-nav-menu-arrow-size: 12px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
