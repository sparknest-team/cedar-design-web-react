## API

# Overlay API

`Overlay` 渲染遮罩和上方的内容。需要初始焦点、焦点限制或对话框无障碍名称时，可使用 `Dialog` 或由内容负责这些行为。

### Overlay Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控显示状态；配合 `onOpenChange` 管理显示与隐藏。 | `boolean` | `-` |
| `defaultOpen` | 非受控初始显示状态。 | `boolean` | `false` |
| `popupContainer` | 挂载容器，可传选择器或元素，默认挂载到所属文档的 `body`。传 `false` 时原地渲染，初始打开的浮层会出现在服务端 HTML 中。 | `string \| HTMLElement \| false` | `-` |
| `lockScroll` | 是否锁定滚动。挂载容器在离场过渡结束前保持滚动锁定，原地渲染时锁定所属文档的 `body`。 | `boolean` | `true` |
| `unmountOnClose` | 关闭后是否卸载内容；设为 `false` 可在关闭后保留内容。 | `boolean` | `true` |
| `overlayClosable` | 点击当前活动遮罩时是否同时请求关闭。 | `boolean` | `true` |
| `escToClose` | 顶层浮层收到尚未处理的 `Escape` 键时是否同时请求关闭。 | `boolean` | `true` |
| `zIndex` | 覆盖自动计算的堆叠层级。 | `number` | `-` |
| `dir` | 覆盖从上下文继承的阅读方向。 | `string` | `-` |

### Overlay Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 放置在遮罩上方的内容。 |

### Overlay Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求变更显示状态时调用；请求关闭时收到 `false`。 |
| `onClick` | `(event: MouseEvent) => void` | 指针从当前遮罩按下并在遮罩上点击时触发，接收原生 `MouseEvent`；`overlayClosable` 为 `true` 时同时请求关闭。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 顶层浮层收到尚未处理的 `Escape` 时调用；`escToClose` 为 `true` 时同时请求关闭。 |
| `onOpen` | `() => void` | 入场过渡开始时调用。 |
| `onOpened` | `() => void` | 入场过渡结束时调用。 |
| `onClose` | `() => void` | 离场过渡开始时调用。 |
| `onClosed` | `() => void` | 离场过渡结束时调用。 |

### Overlay Methods

通过 `ref` 获取 `OverlayInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前浮层是否位于顶层，以及指定事件是否归属当前浮层。 |

## Types

```ts
import {
  Overlay,
  type OverlayInstance,
  type OverlayProps,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-overlay-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-overlay-background-color` | `var(--c-sys-color-scrim)` | `background-color` |
| `--c-overlay-content-z-index` | `var(--c-sys-layer-raised)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-overlay-background-color: var(--c-sys-color-scrim);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
