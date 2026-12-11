## 折叠面板 API

从 `@cedar-design/ui-react/collapse` 导入 `Collapse`、`CollapseItem` 及相关类型，从 `@cedar-design/ui-react/collapse/style` 导入样式。

### Collapse 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `CollapseActiveNames`（`(string \| number)[]`） | - | 受控当前展开面板的 `name` 数组。 |
| `defaultValue` | `CollapseActiveNames` | `[]` | 非受控初始展开面板的 `name` 数组。 |
| `accordion` | `boolean` | `false` | 手风琴模式，启用后同时最多展开一项。 |
| `destroyOnHide` | `boolean` | `false` | 收起过渡动画完成后是否卸载子面板内容；也可在单个 `CollapseItem` 上单独设置覆盖。 |
| `showExpandIcon` | `boolean` | - | 是否统一显示展开箭头图标；单项显式配置优先。 |
| `expandIconPosition` | `'left' \| 'right'` | `'left'` | 展开图标在标题栏中的位置。 |
| `bordered` | `boolean` | `true` | 是否显示外边框。 |
| `divider` | `boolean` | `true` | 是否显示面板项之间的分隔线。 |
| `offset` | `boolean` | `false` | 是否为已展开的面板项增加上下间距偏移。 |

### Collapse 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Collapse.Item`（`CollapseItem`）子面板列表。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | 组级别的自定义展开图标渲染函数；单项上的 `expandIcon` 优先级高于组级配置。 |

### Collapse 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(names: CollapseActiveNames) => void` | 面板展开项切换时先调用，报告本次提议的展开 `name` 数组。 |
| `onChange` | `(names: CollapseActiveNames, event: Event) => void` | 紧随 `onValueChange` 调用，报告同一提议的展开数组及触发该变更的原生事件。 |

### Collapse 实例方法

通过 `ref`（类型 `CollapseInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggleAll` | `(options: { expand: boolean \| 'inverse'; skipDisabled?: boolean }) => void` | 批量展开（`true`）、全部收起（`false`）或反选（`'inverse'`）面板；`skipDisabled` 为 `true` 时保留禁用项当前状态。该方法基于当前配置执行，在手风琴模式（`accordion={true}`）下不执行操作。 |

### CollapseItem 属性

可通过 `Collapse.Item` 或 `CollapseItem` 声明单个折叠面板项。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `string \| number`（必填） | - | 面板项在当前 `Collapse` 内的唯一标识。 |
| `headingLevel` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - | 为面板标题赋予 `1` 至 `6` 级原生标题语义。 |
| `region` | `boolean` | `true` | 是否将展开内容区域声明为带可访问名称的区域地标（`role="region"`）。 |
| `disabled` | `boolean` | `false` | 是否禁用当前面板项的标题切换激活。 |
| `showExpandIcon` | `boolean` | `true` | 当前面板项是否显示展开图标。 |
| `destroyOnHide` | `boolean` | `false` | 当前面板项收起过渡完成后是否卸载面板内容。 |

### CollapseItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 面板头部标题内容。 |
| `extra` | `ReactNode` | 标题栏右侧独立于标题切换触发的操作内容。 |
| `children` | `ReactNode` | 折叠面板展开后显示的主体内容。 |
| `expandIcon` | `(state: { expanded: boolean; disabled: boolean; position: 'left' \| 'right' }) => ReactNode` | 当前面板项专属的展开图标渲染函数，优先于 `Collapse` 上的 `expandIcon`。 |

### CollapseItem 实例引用

`ref`（类型 `CollapseItemInstance`，即 `HTMLDivElement`）指向单个折叠面板项根 `div` 元素。
