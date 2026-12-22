## API

从 `@cedar-design/ui-react/affix` 导入 `Affix`、`AffixProps`、`AffixInstance` 和 `AffixTarget`，从 `@cedar-design/ui-react/affix/style` 导入样式。

### Affix Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `offsetTop` | 距滚动容器顶部边缘触发固定的偏移距离。同时传入 `offsetBottom` 时以 `offsetBottom` 优先；JavaScript 模式支持数字、`px`、`rem` 和视口单位。 | `number \| string` | `0` |
| `offsetBottom` | 距滚动容器底部边缘触发固定的偏移距离，优先级高于 `offsetTop`。JavaScript 模式支持数字、`px`、`rem` 和视口单位。 | `number \| string` | - |
| `target` | 位置测量的滚动目标，接受选择器、`HTMLElement` 或 `Window`。 | `AffixTarget`（`string \| HTMLElement \| Window`） | - |
| `targetContainer` | 可选的额外滚动监听容器，接受选择器、`HTMLElement` 或 `Window`。 | `AffixTarget`（`string \| HTMLElement \| Window`） | - |
| `zIndex` | 固定状态下的层级顺序（`z-index`）。 | `number \| string` | `10` |
| `disabled` | 是否关闭固定行为。 | `boolean` | `false` |
| `cssMode` | 是否启用 CSS `sticky` 模式；启用后遵循浏览器的滚动祖先规则。 | `boolean` | `false` |

### Affix Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 需要固定在目标区域内的子节点内容。 |

### Affix Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(fixed: boolean, offset: number) => void` | 固定状态或测量偏移变化时触发，接收新的固定状态和测量偏移值。 |

### Affix Methods

通过 `ref`（类型 `AffixInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `updatePosition` | `() => Promise<void>` | 布局变化后重新绑定滚动目标并测量当前位置，可等待返回的 `Promise` 完成。 |

## Types

```ts
import {
  Affix,
  type AffixInstance,
  type AffixProps,
  type AffixTarget,
} from '@cedar-design/ui-react'
```

```ts
export type AffixTarget = string | HTMLElement | Window
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
