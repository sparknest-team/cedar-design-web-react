## NavMenu API

从 `@cedar-design/ui-react/nav-menu` 导入 `NavMenu`、`NavMenuItem`、`NavMenuProps`、`NavMenuInstance`。按需样式入口为 `@cedar-design/ui-react/nav-menu/style`。

保存下来的菜单（`NavMenu`）和业务入口（`NavMenuItem`）实例句柄始终读取最新已提交的属性配置；在 React `Activity` 隐藏组件期间或组件卸载后调用实例方法不会产生效果。

### NavMenu 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `activeItem` | `NavMenuKey \| null` | - | 受控控制哪个 `NavMenu.Item` 业务入口处于激活状态。当前激活入口、入口内的选中值和面板展开状态各自独立。 |
| `defaultActiveItem` | `NavMenuKey \| null` | `null` | 非受控初始激活的业务入口键值。 |
| `mode` | `'vertical' \| 'horizontal'` | `'vertical'` | 导航菜单布局方向（纵向或横向）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 菜单尺寸。 |
| `disabled` | `boolean` | `false` | 是否禁用整个导航菜单及内部入口。 |
| `options` | `NavMenuOption[]` | `[]` | 树形菜单选项数据（支持普通项 `'item'`、分组 `'group'` 和分隔线 `'divider'`）。 |
| `fieldNames` | `NavMenuFieldNames`（`{ key?, label?, children?, disabled? }`） | - | 将业务数据字段映射为标识、标签、子项及禁用字段。 |
| `value` | `NavMenuKey \| null` | - | 受控控制已选中的末级菜单项键值。 |
| `defaultValue` | `NavMenuKey \| null` | `null` | 非受控初始选中的末级菜单项键值。 |
| `expandedKeys` | `NavMenuKey[]` | - | 独立于选中值受控管理展开的子菜单键值列表。 |
| `defaultExpandedKeys` | `NavMenuKey[]` | `[]` | 非受控初始展开的子菜单键值列表。 |
| `defaultExpandAll` | `boolean` | `false` | 初始渲染时是否默认展开全部子菜单节点。 |
| `autoExpandSelected` | `boolean` | `true` | 选中深层菜单项时是否自动展开其祖先路径。 |
| `accordion` | `boolean` | `false` | 是否开启手风琴模式（同级仅保留一个展开分支）。 |
| `responsive` | `boolean` | `true` | 横向模式下空间不足时，是否自动将超出项收纳到“更多”溢出入口。 |
| `overflowLabel` | `string` | - | 横向溢出收纳入口的自定义展示文案。 |
| `collapsed` | `boolean` | - | 受控控制纵向导航折叠状态；未显式传入时可自动跟随外层 `Layout.Sider` 侧栏折叠状态。 |
| `defaultCollapsed` | `boolean` | `false` | 非受控初始纵向折叠状态。 |
| `indent` | `number` | `24` | 纵向树形子菜单每层缩进像素值。 |
| `rootIndent` | `number` | `12` | 纵向根节点基础内边距像素值。 |
| `collapsedWidth` | `number` | `56` | 纵向折叠态下的导航宽度（像素）。 |
| `iconSize` | `number` | `20` | 菜单图标尺寸（像素）。 |
| `nodeProps` | `(context: NavMenuRenderContext) => HTMLAttributes<HTMLDivElement>` | - | 根据节点渲染上下文 `{ option, active, expanded, level }` 为选项节点注入原生 DOM 属性。 |
| `popupContainer` | `PopupContainer`（`string \| HTMLElement \| false`） | - | 折叠态、横向子菜单及内部入口弹层的默认挂载容器。 |
| `popupClass` | `string` | - | 弹层附加样式类名。 |

### NavMenu 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 通过 `NavMenu.Item`（`NavMenuItem`）声明顶层业务入口列表。 |
| `renderLabel` | `(context: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点标签。 |
| `renderIcon` | `(context: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点图标。 |
| `renderExtra` | `(context: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义菜单节点尾部附加内容。 |

### NavMenu 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | 激活的 `NavMenu.Item` 业务入口变化时触发。 |
| `onValueChange` | `(key: NavMenuKey) => void` | 选中的树形末级菜单项键值变化时触发。 |
| `onSelect` | `(key: NavMenuKey, option: NavMenuOption, event: Event) => void` | 选中树形菜单项时触发，接收键值、原始选项对象和触发事件。 |
| `onExpandedKeysChange` | `(keys: NavMenuKey[]) => void` | 展开的子菜单键值集合变化时触发。 |
| `onCollapsedChange` | `(collapsed: boolean) => void` | 纵向折叠状态变化时触发。 |

### NavMenu 实例方法

通过 `ref`（类型 `NavMenuInstance` / `NavMenuExposed`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭当前打开的浮层子菜单或业务入口面板。 |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | 命令式切换激活的 `NavMenu.Item` 业务入口。 |
| `resize` | `() => void` | 重新测量容器尺寸并刷新横向响应式溢出收纳计算。 |
| `showOption` | `(key?: NavMenuKey \| null) => void` | 展开通往指定菜单项键值的全部祖先分支以使其可见。 |
| `scrollTo` | `(key?: NavMenuKey \| null) => Promise<void>` | 展开祖先路径并将目标项按最近可见对齐（`nearest`）滚动到视口内；并发调用时只有当前最新有效请求会执行滚动。 |
| `setCollapsed` | `(collapsed: boolean) => void` | 命令式设置纵向折叠状态。 |

### NavMenuItem 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `NavMenuKey` | - | 业务入口唯一标识，用于与外层 `NavMenu` 的 `activeItem` 关联。 |
| `value` | `NavMenuKey \| null` | - | 入口内选项树的受控选中值。 |
| `defaultValue` | `NavMenuKey \| null` | `null` | 入口内选项树的非受控初始选中值。 |
| `options` | `NavMenuOption[]` | `[]` | 入口下拉面板内渲染的树形选项数据。 |
| `fieldNames` | `NavMenuFieldNames` | - | 入口内 `options` 的字段映射配置。 |
| `optionsMode` | `'vertical' \| 'horizontal'` | `'vertical'` | 入口弹层内选项菜单的排列方向。 |
| `open` | `boolean` | - | 受控控制入口面板的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始面板展开状态。 |
| `hideOnSelect` | `boolean` | `true` | 在入口面板内完成选中后是否自动收起面板。 |
| `highlight` | `boolean` | - | 是否对入口触发项应用视觉高亮强调。 |
| `disabled` | `boolean` | - | 是否禁用当前业务入口（未设置时继承外层 `NavMenu` 的 `disabled`）。 |
| `unmountOnClose` | `boolean` | `false` | 面板关闭后是否卸载内部 DOM（默认保留面板内容）。 |
| `popupLayout` | `'dropdown' \| 'full-width' \| 'full-height' \| 'full'` | `'dropdown'` | 入口弹层的空间布局形态（常规下拉、通栏宽、通栏高或全屏填充）。 |
| `placement` | `TriggerProps['placement']` | `'bottom-start'` | 入口弹层相对触发项的弹出方位。 |
| `trigger` | `TriggerProps['trigger']` | `'click'` | 入口弹层的打开触发方式。 |
| `popupContainer` | `TriggerProps['popupContainer']` | - | 入口弹层挂载位置（默认继承外层 `NavMenu`）。 |
| `popupClass` | `string` | - | 入口弹层附加类名。 |
| `popupStyle` | `CSSProperties` | - | 入口弹层内联样式。 |

### NavMenuItem 渲染属性

`NavMenuItemSlotContext` 提供 `{ value, selectedOption, active, open, select, close }`，便于自定义业务面板内部读取状态并提交选择或收起面板。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | 业务入口触发按钮展示文案（未提供 `children` 时使用）。 |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | 业务入口触发区自定义内容或作用域渲染函数。 |
| `content` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | 自定义入口弹出业务面板内容或作用域渲染函数。 |
| `renderOptionLabel` | `(context: NavMenuRenderContext) => ReactNode` | 自定义入口面板内 `options` 节点的标签渲染。 |
| `renderOptionIcon` | `(context: NavMenuRenderContext) => ReactNode` | 自定义入口面板内 `options` 节点的图标渲染。 |
| `renderOptionExtra` | `(context: NavMenuRenderContext) => ReactNode` | 自定义入口面板内 `options` 节点的附加内容渲染。 |

### NavMenuItem 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(key: NavMenuKey \| null) => void` | 观察入口建议更新的选中键值。 |
| `onSelect` | `(key: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | 入口内发生选择时触发，接收选中的键、对应的原始选项（存在时）和触发事件。 |
| `onOpenChange` | `(open: boolean) => void` | 入口弹层展开状态变化时触发。 |

### NavMenuItem 实例方法

通过入口 `ref`（类型 `NavMenuItemInstance` / `NavMenuItemExposed`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | 命令式选中指定键值（传 `null` 清空），并在启用 `hideOnSelect` 时收起面板。 |
| `close` | `() => void` | 命令式关闭当前业务入口面板。 |
| `setOpen` | `(open: boolean) => void` | 命令式设置当前业务入口面板的展开或收起状态。 |
