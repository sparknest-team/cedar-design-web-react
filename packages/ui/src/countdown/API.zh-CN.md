## API

从 `@cedar-design/ui-react/countdown` 导入 `Countdown`、`CountdownProps`、`CountdownInstance` 和 `CountdownTimeData`。样式入口为 `@cedar-design/ui-react/countdown/style`。

### Countdown Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `time` | 剩余总时长（毫秒），接受非负数字或数值字符串。 | `number \| string` | `0` |
| `format` | 时间展示格式字符串，支持 `DD`、`HH`、`mm`、`ss` 以及 `S`、`SS`、`SSS`；省略较大单位时，其数值会自动折算计入下一个更小的单位。 | `string` | `'HH:mm:ss'` |
| `autoStart` | 控制初始化及调用 `reset()` 重置后是否自动启动倒计时。 | `boolean` | `true` |

### Countdown Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | 自定义时间渲染函数，接收包含 `{ days, hours, minutes, seconds, milliseconds }` 的 `CountdownTimeData`（使用后替代内置 `format` 字符串渲染）。 |

### Countdown Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | 倒计时跳帧或重置更新时触发，接收当前拆分后的 `CountdownTimeData`。 |
| `onEnd` | `() => void` | 倒计时归零结束时触发。 |

### Countdown Methods

通过 `ref`（类型 `CountdownInstance` / `CountdownExpose`）调用以下计时控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 启动或继续倒计时。 |
| `pause` | `() => void` | 暂停倒计时并保留当前剩余毫秒数。 |
| `reset` | `() => void` | 按当前 `time` 重置剩余时间，并根据 `autoStart` 决定是否立即重新启动。 |

## Types

```ts
import {
  Countdown,
  type CountdownEmits,
  type CountdownExpose,
  type CountdownInstance,
  type CountdownProps,
  type CountdownSlots,
  type CountdownTimeData,
} from '@cedar-design/ui-react'
```

```ts
export type CountdownInstance = CountdownExpose
export type CountdownEmits = {change:[time:CountdownTimeData]
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-countdown-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-countdown-text-font-size` | `var(--c-font-size-lg)` | `font-size` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-countdown-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
