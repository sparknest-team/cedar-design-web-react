## API

从 `@cedar-design/ui-react/ripple` 导入 `Ripple`、`useRippleRef`、`RippleProps`、`RippleDirectiveValue` 和 `RippleInstance`。样式入口为 `@cedar-design/ui-react/ripple/style`。`Ripple` 在已有 HTML 宿主上添加视觉反馈，可操作项应使用原生交互元素。

### Ripple Props

全局可通过 `Context.enableRipple` 控制是否允许开始新的水波。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 设置随后创建的水波颜色，默认由水波 CSS 变量 `--c-ripple-color` 提供 | `string` | `-` |
| `disabled` | 关闭该宿主的视觉效果；原生点击和键盘激活照常触发 | `boolean` | `false` |

### Ripple Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (node: HTMLElement \| null) => void) => ReactNode` | 渲染函数，接收用于绑定宿主 HTML 元素的 `ref` 回调 |

### Ripple Hooks

| Hook | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useRippleRef` | `<T extends HTMLElement = HTMLElement>(options?: RippleDirectiveValue) => (node: T \| null) => void` | 返回用于 HTML 元素的 `ref` 回调，`options` 支持与 `Ripple` 组件相同的 `color` 和 `disabled` 配置 |

### Ripple Methods

`Ripple` 不渲染额外包装节点，通过 `children` 渲染函数参数或 `useRippleRef` 返回的回调直接绑定宿主元素。类型 `RippleInstance` 对应 `HTMLElement`。

## Types

```ts
import {
  useRippleRef,
  Ripple,
  type RippleDirectiveValue,
  type RippleInstance,
  type RippleProps,
} from '@cedar-design/ui-react'
```

```ts
export type RippleInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-ripple-color` | `currentColor` | `background-color` |
| `--c-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` | `transition` |
| `--c-ripple-expand-duration` | `200ms` | `transition` |
| `--c-ripple-fade-duration` | `140ms` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-ripple-color: currentColor;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
