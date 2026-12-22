## API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/scrollbar` 导入 `Scrollbar`、`ScrollbarProps` 和 `ScrollbarInstance`。按需加载样式时导入 `@cedar-design/ui-react/scrollbar/style`。

### Scrollbar Props

其余原生 `HTMLDivElement` 属性（如 `id`、`dir`、`className`、`style`、`role`、`tabIndex`、`aria-label` 等）均直接作用于内部原生视口。要支持键盘滚动，可将视口设为可聚焦并提供可访问名称。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 默认的 `'embed'` 让滚动条贴于视口内侧；`'track'` 在视口外侧为可见的轨道预留空间 | `'embed' \| 'track'` | `'embed'` |
| `outerClass` | 外框的类名，支持字符串、布尔类名对象及其数组 | `OuterClass` | `-` |
| `outerStyle` | 外框的样式，支持样式对象、CSS 声明字符串、嵌套数组及条件值 `false` | `ScrollbarOuterStyle` | `undefined` |
| `hide` | 是否隐藏所有自定义滚动条轨道；内容仍可通过原生方式滚动 | `boolean` | `false` |
| `disableHorizontal` | 是否隐藏横向自定义滚动条轨道；内容仍可通过原生方式滚动 | `boolean` | `false` |
| `disableVertical` | 是否隐藏纵向自定义滚动条轨道；内容仍可通过原生方式滚动 | `boolean` | `false` |

### Scrollbar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 原生视口中的滚动内容；组件会自动观察视口与子内容的尺寸和变化 |

### Scrollbar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 视口滚动时触发，收到视口的原生 `Event`；返回 Promise 不会延迟滚动 |

### Scrollbar Methods

通过 `ref`（类型 `ScrollbarInstance`）可访问以下成员与方法。水平滚动使用浏览器的原生坐标（Chromium 在 RTL 下的横向偏移可以是负值）。恢复保留的视口后，原实例引用可以继续发送命令；视口断开期间发出的命令不会改变滚动位置。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `containerRef` | `readonly HTMLDivElement \| null` | 当前原生视口元素；视口断开时为 `null` |
| `scrollTo` | `(options?: number \| ScrollToOptions, y?: number) => void` | 转发两个原生坐标 `(x, y)`（提供任一坐标时，省略的坐标默认为 `0`），或转发原生 `ScrollToOptions`（包括 `left`、`top` 和 `behavior`） |
| `scrollTop` | `(top: number) => void` | 设置纵向单轴坐标（支持 `0`）；横向坐标按浏览器的原生规则处理 |
| `scrollLeft` | `(left: number) => void` | 设置横向单轴坐标（支持 `0`）；纵向坐标按浏览器的原生规则处理 |

## Types

```ts
import {
  Scrollbar,
  type ScrollbarInstance,
  type ScrollbarProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-scrollbar-thumb-bar-background-color` | `var(--c-sys-color-border-subtle)` | `background-color` |
| `--c-scrollbar-thumb-bar-background-color-hover` | `var(--c-sys-color-border-default)` | `background-color` |
| `--c-scrollbar-thumb-bar-border-radius` | `6px` | `border-radius` |
| `--c-scrollbar-thumb-bar-size` | `9px` | `height`, `margin`, `width` |
| `--c-scrollbar-track-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-scrollbar-track-border-color` | `var(--c-sys-color-border-subtle)` | `border-bottom`, `border-left`, `border-right`, `border-top` |
| `--c-scrollbar-track-border-size` | `1px` | `border-bottom`, `border-left`, `border-right`, `border-top`, `margin`, `right` |
| `--c-scrollbar-track-size` | `15px` | `height`, `margin`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-scrollbar-thumb-bar-background-color: var(--c-sys-color-border-subtle);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
