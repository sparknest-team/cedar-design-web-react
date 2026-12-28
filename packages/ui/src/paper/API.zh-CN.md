## API

# Paper API

`Paper` 用原生 `div` 承载内容，并透传其余根节点属性。

### Paper Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `bordered` | 单独控制是否显示边框，与阴影相互独立。 | `boolean` | `false` |
| `elevation` | 阴影等级；`true` 对应第 2 级，数值四舍五入后限制在 `0`–`24` 级。 | `boolean \| number` | `false` |
| `width` | 表面宽度。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 | `number \| string` | `-` |
| `height` | 表面高度。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 | `number \| string` | `-` |
| `radius` | 表面圆角。支持 CSS 长度和表达式；非负数字或数字字符串按像素（`px`）处理，可用行内 `style` 覆盖。 | `number \| string` | `-` |
| `round` | 将圆角设为 `50%`，等宽等高时呈圆形；显式设置的 `radius` 优先。 | `boolean` | `false` |
| `inline` | 使用 `inline-flex` 排列。 | `boolean` | `false` |
| `ripple` | 启用表面交互水波反馈（不会自动赋予按钮语义）。 | `boolean` | `false` |

### Paper Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置表面内容。需要键盘操作时，应在表面内放置原生按钮。 |

### Paper Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `MouseEventHandler<HTMLDivElement>` | 表面或其 DOM 后代被点击时触发，接收 React 鼠标事件。 |

### Paper Methods

`ref`（`PaperInstance`）指向根节点的 `HTMLDivElement`。

## Types

```ts
import {
  Paper,
  type PaperInstance,
  type PaperProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

内置主题可覆盖背景和圆角。bordered=false 不占边框空间，开启后使用 border-box；固定宽高包含边框。背景、边框和阴影彼此独立。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-paper-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-paper-border-color` | `var(--c-sys-surface-card-border-color)` | `border` |
| `--c-paper-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius` |
| `--c-paper-border-width` | `var(--c-sys-surface-card-border-width)` | `border` |
| `--c-paper-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-paper-transition-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-paper-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
