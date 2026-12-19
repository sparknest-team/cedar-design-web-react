## Menu API

从 `@cedar-design/ui-react/menu` 导入 `Menu`、`MenuOption`、`MenuProps`、`MenuInstance`。按需样式入口为 `@cedar-design/ui-react/menu/style`。

### Menu 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `options` | `MenuOptionData[]` | `[]` | 提供菜单项（`type: 'item'`）、分组（`'group'`）或分隔线（`'divider'`）数据记录。 |
| `fieldNames` | `MenuFieldNames`（`{ label?, value?, children?, disabled? }`） | - | 将业务数据字段映射为标签、值、子项及禁用字段。 |
| `modelValue` | `MenuValue` | - | 受控当前选中的菜单项值。 |
| `defaultValue` | `MenuValue` | - | 非受控初始选中的菜单项值。 |
| `submenuTrigger` | `'click' \| 'hover'` | `'hover'` | 子菜单的展开触发方式（点击或悬停）。 |
| `hideOnSelect` | `boolean` | `true` | 选中菜单项后是否自动关闭菜单。若在选择回调中关闭并重新打开菜单，新打开的菜单会保持可见。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | 菜单尺寸。 |
| `disabled` | `boolean` | `false` | 是否禁用整个菜单交互。 |
| `reference` | `Reference`（`HTMLElement \| SVGElement \| string`） | - | 指定外部元素或选择器作为菜单触发锚点。 |
| `trigger` | `TriggerEvent \| TriggerEvent[]` | `'click'` | 菜单触发方式，支持点击（`'click'`）、悬停（`'hover'`）或右键菜单（`'contextMenu'`）等。 |
| `open` | `boolean` | - | 受控控制菜单弹层的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始展开状态。 |
| `placement` | `MenuPlacement` | `'bottom'` | 菜单弹层相对于触发点的弹出方位。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | 弹层定位策略。 |
| `popupContainer` | `PopupContainer`（`string \| HTMLElement \| false`） | - | 菜单弹层挂载容器；传 `false` 原地挂载。 |
| `popupClass` | `PopupClassValue` | - | 菜单弹层附加类名。 |
| `offsetX` | `number \| string` | `0` | 菜单弹层水平坐标偏移量。 |
| `offsetY` | `number \| string` | `0` | 菜单弹层垂直坐标偏移量。 |
| `popupMaxHeight` | `boolean \| number` | `true` | 限制菜单面板最大高度（开启默认高度上限或指定像素值）；高度受限时菜单面板内部可滚动。 |
| `elevation` | `boolean \| number` | `true` | 菜单面板阴影层级。 |
| `unmountOnClose` | `boolean` | `true` | 关闭后是否卸载菜单弹层内容。 |
| `closeOnClickReference` | `boolean` | `true` | 点击触发锚点时是否切换关闭已打开的菜单。 |
| `autoFitPopupWidth` | `boolean` | `false` | 是否使弹层宽度自动匹配触发元素宽度。 |
| `mouseEnterDelay` | `number` | `100` | 悬停打开菜单的延迟毫秒数。 |
| `mouseLeaveDelay` | `number` | `100` | 指针离开后关闭菜单的延迟毫秒数。 |
| `cover` | `boolean` | `false` | 弹层是否覆盖在触发锚点之上。 |
| `alignPoint` | `boolean` | `false` | 是否跟随指针点击坐标定位（常配合右键菜单使用）。 |

### Menu 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为菜单触发点的单个子元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发点渲染函数；自定义触发点应保留回调中 `scope.bindReference(...)` 提供的绑定属性。 |
| `optionLabel` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }`（原始选项、选中状态与嵌套层级）自定义选项标签。 |
| `optionIcon` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义选项前置图标。 |
| `optionExtra` | `(context: MenuRenderContext) => ReactNode` | 根据 `{ option, active, level }` 自定义选项右侧附加内容。 |
| `content` | `ReactNode` | 自定义菜单正文内容（可组合独立 `MenuOption`）。 |
| `footer` | `ReactNode` | 自定义菜单底部页脚内容。 |
| `empty` | `ReactNode` | 无可用菜单项时的自定义空态内容。 |

### Menu 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(value: MenuValue) => void` | 选中值变化时触发；选择菜单项时会先通知模型更新（`onModelValueChange`），再触发 `onSelect`。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | 选中某个菜单项时触发，接收选中值、原始选项对象和鼠标事件（在 `onModelValueChange` 之后触发）。 |
| `onOpenChange` | `(open: boolean) => void` | 菜单展开或收起请求变化时触发。 |
| `onOpen` | `() => void` | 菜单开始展开时触发。 |
| `onOpened` | `() => void` | 菜单展开过渡完成时触发。 |
| `onClose` | `() => void` | 菜单开始关闭时触发。 |
| `onClosed` | `() => void` | 菜单关闭过渡完成时触发。 |
| `onKeyEscape` | `() => void` | 打开状态下按下 `Escape` 键时触发。 |

### Menu 实例方法

通过 `ref` 获取 `MenuInstance`；除下列方法外，还可通过保存的实例读取只读属性 `computedOpen`（查询菜单当前是否打开）、`menu`（底层 `TriggerInstance | null`）和 `panel`（面板 `HTMLDivElement | null`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开菜单。 |
| `close` | `() => void` | 命令式关闭菜单。 |
| `resize` | `() => void` | 重新测量并更新菜单弹层定位与最大高度。 |
| `focusReference` | `() => void` | 将焦点移回菜单触发锚点元素。 |
| `setReference` | `(reference?: Reference) => void` | 动态替换外部触发锚点元素。 |

### MenuOption 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `MenuValue` | - | 当前独立菜单选项的标识值。 |
| `disabled` | `boolean` | `false` | 是否禁用当前菜单选项。 |
| `highlight` | `boolean` | `false` | 是否强制以高亮激活态展示当前选项。 |
| `ripple` | `boolean` | `true` | 点击时是否显示水波纹反馈。 |
| `option` | `MenuOptionData` | - | 关联的原始菜单项数据记录。 |
| `childrenTrigger` | `boolean` | `false` | 当前选项是否作为子菜单展开触发项（为 `true` 时点击不直接触发叶节点选中）。 |
| `uninjectContext` | `boolean` | `false` | 是否脱离外层 `Menu` 的选中上下文独立渲染。 |

### MenuOption 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项主文案（未提供 `children` 时使用）。 |
| `children` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项自定义主体内容（优先级高于 `label`）。 |
| `icon` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项前置图标内容。 |
| `suffix` | `ReactNode \| ((context: MenuRenderContext) => ReactNode)` | 菜单项尾部附加内容。 |

### MenuOption 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击菜单项时触发；在回调中调用 `event.preventDefault()` 可阻止外层 `Menu` 将该项设为选中。 |

### MenuOption 实例方法

`MenuOptionInstance` 继承自原生 `HTMLButtonElement`，暴露只读属性 `root`（按钮元素）、`isFocusing`（焦点状态）与 `optionSelected`（选中状态），并提供以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 触发选项点击处理（含禁用拦截、`onClick` 调用及默认行为判断）。 |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | 直接向所属 `Menu` 提交当前选项的选中操作。 |
