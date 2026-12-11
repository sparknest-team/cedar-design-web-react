## Statistic API

从 `@cedar-design/ui-react/statistic` 导入 `Statistic`、`StatisticProps` 和 `StatisticInstance`。样式入口为 `@cedar-design/ui-react/statistic/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| string \| Date` | - | 统计数值，支持有限数字、字符串或 `Date` 实例。未提供 `value` 时优先展示 `children`，否则显示 `placeholder`。开发环境下传入非有限数字会输出警告。 |
| `format` | `string` | `'HH:mm:ss'` | 当 `value` 为有效 `Date` 实例时使用的 `dayjs` 格式化模板。 |
| `placeholder` | `string` | - | 未提供 `value` 且无有效 `children` 时显示的占位文本。 |
| `precision` | `number` | `0` | 数字值保留的小数位数（`0` 至 `100` 的整数）。在动画过程中调整小数格式会保留当前动画进度。 |
| `separator` | `string` | `','` | 自定义千分位分组分隔符，仅在 `showGroupSeparator` 开启时生效。 |
| `showGroupSeparator` | `boolean` | `false` | 是否开启整数部分的千分位分组显示。 |
| `tabularNums` | `boolean` | `false` | 是否为数值启用等宽数字排版（`tabular-nums`）。 |
| `valueStyle` | `CSSProperties` | - | 应用于数值容器的内联样式。 |
| `animation` | `boolean` | `false` | 是否对有限数字类型的 `value` 启用递增/过渡动画。 |
| `animationDuration` | `number` | `2000` | 数值动画持续时间（毫秒，需为非负有限数）。 |
| `valueFrom` | `number` | - | 数值动画的起始值；省略时动画起点默认为 `0`。 |
| `start` | `boolean` | `true` | 控制数值动画播放状态。设为 `false` 会暂停动画；重新设回 `true` 会从当前配置的起点（`valueFrom ?? 0`）重播。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 统计项标题内容。 |
| `prefix` | `ReactNode` | 数值前方的自定义前缀内容（展示占位符时不渲染）。 |
| `suffix` | `ReactNode` | 数值后方的自定义后缀内容（展示占位符时不渲染）。 |
| `extra` | `ReactNode` | 数值区域下方的补充说明内容。 |
| `children` | `ReactNode` | 当 `value` 为 `undefined` 时替代数值展示的自定义内容。 |

### 实例引用

`ref`（类型为 `StatisticInstance`）指向原生的根容器 `HTMLDivElement` 元素。
