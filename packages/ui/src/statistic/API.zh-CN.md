## API

从 `@cedar-design/ui-react/statistic` 导入 `Statistic`、`StatisticProps` 和 `StatisticInstance`。样式入口为 `@cedar-design/ui-react/statistic/style`。

### Statistic Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 统计数值，支持有限数字、字符串或 `Date` 实例。未提供 `value` 时优先展示 `children`，否则显示 `placeholder`。开发环境下传入非有限数字会输出警告。 | `number \| string \| Date` | - |
| `format` | 当 `value` 为有效 `Date` 实例时使用的 `dayjs` 格式化模板。 | `string` | `'HH:mm:ss'` |
| `placeholder` | 未提供 `value` 且无有效 `children` 时显示的占位文本。 | `string` | - |
| `precision` | 数字值保留的小数位数（`0` 至 `100` 的整数）。在动画过程中调整小数格式会保留当前动画进度。 | `number` | `0` |
| `separator` | 自定义千分位分组分隔符，仅在 `showGroupSeparator` 开启时生效。 | `string` | `','` |
| `showGroupSeparator` | 是否开启整数部分的千分位分组显示。 | `boolean` | `false` |
| `tabularNums` | 是否为数值启用等宽数字排版（`tabular-nums`）。 | `boolean` | `false` |
| `valueStyle` | 应用于数值容器的内联样式。 | `CSSProperties` | - |
| `animation` | 是否对有限数字类型的 `value` 启用递增/过渡动画。 | `boolean` | `false` |
| `animationDuration` | 数值动画持续时间（毫秒，需为非负有限数）。 | `number` | `2000` |
| `valueFrom` | 数值动画的起始值；省略时动画起点默认为 `0`。 | `number` | - |
| `start` | 控制数值动画播放状态。设为 `false` 会暂停动画；重新设回 `true` 会从当前配置的起点（`valueFrom ?? 0`）重播。 | `boolean` | `true` |

### Statistic Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 统计项标题内容。 |
| `prefix` | `ReactNode` | 数值前方的自定义前缀内容（展示占位符时不渲染）。 |
| `suffix` | `ReactNode` | 数值后方的自定义后缀内容（展示占位符时不渲染）。 |
| `extra` | `ReactNode` | 数值区域下方的补充说明内容。 |
| `children` | `ReactNode` | 当 `value` 为 `undefined` 时替代数值展示的自定义内容。 |

### Statistic Methods

`ref`（类型为 `StatisticInstance`）指向原生的根容器 `HTMLDivElement` 元素。

## Types

```ts
import {
  Statistic,
  type StatisticInstance,
  type StatisticProps,
  type StatisticSlots,
} from '@cedar-design/ui-react'
```

```ts
export type StatisticInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-statistic-decimal-font-size` | `inherit` | `font-size` |
| `--c-statistic-extra-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-statistic-extra-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-statistic-extra-margin-top` | `var(--c-sys-space-4)` | `margin-top` |
| `--c-statistic-prefix-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-statistic-prefix-font-size` | `14px` | `font-size` |
| `--c-statistic-prefix-spacing` | `var(--c-sys-space-1)` | `margin-inline-end` |
| `--c-statistic-suffix-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-statistic-suffix-font-size` | `14px` | `font-size` |
| `--c-statistic-suffix-spacing` | `var(--c-sys-space-1)` | `margin-inline-start` |
| `--c-statistic-title-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-statistic-title-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-statistic-title-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom` |
| `--c-statistic-value-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-statistic-value-font-size` | `26px` | `font-size` |
| `--c-statistic-value-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-statistic-decimal-font-size: inherit;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
