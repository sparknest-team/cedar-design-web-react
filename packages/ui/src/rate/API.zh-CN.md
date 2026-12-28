## API

从 `@cedar-design/ui-react/rate` 导入 `Rate`、`RateProps` 和 `RateInstance`。样式入口为 `@cedar-design/ui-react/rate/style`。

### Rate Props

连续操作时，非受控模式沿用即时更新的本地评分，受控模式使用父组件已接受的评分。键盘聚焦时可通过方向键、`Home` 和 `End` 按步长调整分值（左右键遵循阅读方向）。在延迟编辑模式下，弹层编辑确认后才发布正式值；取消弹层后，已排队的点击和按键会被丢弃。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控评分值 | `number \| null` | `undefined` |
| `defaultValue` | 非受控初始评分值 | `number` | `0` |
| `count` | 图标数量（有效范围 `(0, 1000]` 并向下取整，超出范围时回退为 `5`；开启 `grading` 时固定为 `5`） | `number \| string` | `5` |
| `allowHalf` | 是否允许半分选择（步长为 `0.5`） | `boolean` | `false` |
| `grading` | 是否开启分级表情模式；分级模式固定使用五档 | `boolean` | `false` |
| `clearable` | 重复选择同一分值时是否清空，同时控制延迟编辑弹层中的清空按钮 | `boolean` | `false` |
| `emptyValue` | 清空时写入的分值（直排模式省略时为 `0`，延迟编辑弹层清空动作省略时回退为 `defaultValue`） | `(number \| null) \| (() => number \| null)` | `undefined` |
| `disabled` | 是否禁用评分交互 | `boolean` | `undefined` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否只读 | `boolean` | `undefined` |
| `icon` | 全量激活态图标（已注册图标名、内置符号名或组件） | `string \| ComponentType` | `-` |
| `emptyIcon` | 空态图标（已注册图标名、内置符号名或组件） | `string \| ComponentType` | `-` |
| `halfIcon` | 半分态图标（省略时回退使用 `icon` 或内置半星图形） | `string \| ComponentType` | `-` |
| `color` | 激活图标配色，支持单一颜色或按分值阈值映射的对象 | `string \| Record<string, string>` | `-` |
| `disabledColor` | 禁用态图标颜色 | `string` | `-` |
| `emptyColor` | 空态图标颜色 | `string` | `-` |
| `size` | 图标尺寸 | `number \| string` | `-` |
| `gap` | 图标之间的间距 | `number \| string` | `-` |
| `ripple` | 交互时是否开启水波纹效果 | `boolean` | `true` |
| `ariaLabel` | 给评分控件（`role="slider"`）命名（也可透传原生 `aria-label`） | `string` | `-` |
| `editMode` | 配置直接编辑或弹层草稿编辑模式 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑弹层的受控打开状态 | `boolean` | `undefined` |
| `defaultOpen` | 延迟编辑弹层的非受控初始打开状态 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载位置（`false` 为原地挂载） | `string \| HTMLElement \| false` | `undefined` |
| `beforeCommit` | 在延迟编辑模式中确认前执行守卫；可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消 | `CommitGuard<number \| null>` | `-` |
| `readPretty` | 是否启用只读阅读态展示 | `boolean` | `undefined` |
| `emptyText` | 阅读态下值为空时的展示文案 | `string` | `'-'` |
| `emptyValues` | 阅读态与表单判空值列表 | `readonly unknown[]` | `[null, undefined, '']` |

### Rate Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | 非分级模式下按评分状态自定义每个位置的字符内容 |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | 定制阅读态（`readPretty`）展示内容 |

### Rate Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | 评分值更新回调，`onValueChange` 先于 `onChange` 触发 |
| `onChange` | `(value: number \| null) => void` | 评分变更回调 |
| `onHoverChange` | `(value: number \| null) => void` | 报告指针悬停预览分数（移出或锁定时报告 `0`） |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变化回调 |

### Rate Methods

通过 `ref`（类型 `RateInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦评分控件（延迟编辑模式下聚焦或展开编辑器） |
| `blur` | `() => void` | 使评分控件或延迟编辑器失焦 |

## Types

```ts
import {
  Rate,
  type RateCharacterSlotProps,
  type RateColor,
  type RateEmits,
  type RateExpose,
  type RateIcon,
  type RateInstance,
  type RateProps,
  type RateReadSlotProps,
  type RateSlots,
} from '@cedar-design/ui-react'
```

```ts
export type RateColor = string | Record<string, string>
export type RateIcon = string | ComponentType
export type RateInstance = RateExpose
```

## CSS Variables

Cedar 默认使用金色星形与紧凑间距；Maple 默认使用主题主色与更大的触控间距。两端同名 CSS 变量具有相同用途，默认值可以不同。

`transition-duration` 控制 hover/颜色过渡，`scale-duration` 控制选中动画，`transition-timing-function` 控制缓动。低动态偏好下关闭非必要动画；`size` / `gap` Prop 会覆盖当前实例的对应 Token。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-rate-action-padding` | `0px` | `padding` |
| `--c-rate-color-active` | `var(--c-gold-6)` | `color` |
| `--c-rate-active-scale` | `1.2` | `transform` |
| `--c-rate-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-rate-empty-color` | `var(--c-sys-color-fill-default)` | `color` |
| `--c-rate-error-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-rate-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-rate-focus-offset` | `2px` | 组件样式 |
| `--c-rate-focus-width` | `2px` | 组件样式 |
| `--c-rate-gap` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-rate-min-height` | `var(--c-size-md)` | `min-height` |
| `--c-rate-scale-duration` | `var(--c-transition-duration-4)` | `animation` |
| `--c-rate-size` | `var(--c-font-size-title-3)` | `font-size` |
| `--c-rate-status-danger-color` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-rate-status-default-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-rate-status-info-color` | `var(--c-sys-color-status-info)` | `color` |
| `--c-rate-status-primary-color` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-rate-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-rate-status-success-color` | `var(--c-sys-color-status-success)` | `color` |
| `--c-rate-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-rate-status-warning-color` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-rate-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-rate-transition-timing-function` | `var(--c-transition-timing-function-standard)` | `animation`, `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-rate-action-padding: 0px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
