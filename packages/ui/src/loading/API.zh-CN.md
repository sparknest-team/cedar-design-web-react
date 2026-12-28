## API

从 `@cedar-design/ui-react/loading` 导入 `Loading`、`LoadingOverlay` 及相关类型，从 `@cedar-design/ui-react/loading/style` 导入样式。

### Loading Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `type` | 内置加载动画图形类型。 | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `size` | 指示器尺寸，接受 `'xs'`–`'xl'` 预设或像素数字。 | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `radius` | 圆形指示器（`type="circle"`）的自定义半径。 | `string \| number` | - |
| `color` | 自定义指示器与提示文案颜色。 | `string` | - |
| `hideIcon` | 启用后隐藏旋转图形，可仅展示 `tip` 加载文案。 | `boolean` | `false` |
| `loading` | 包裹 `children` 时用于控制加载遮罩与 `aria-busy` 忙碌状态的开关（原内容保持挂载）；未传 `children` 单独使用时始终直接展示加载指示器。 | `boolean` | `false` |

### Loading Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 被加载层包裹的内容区域；省略时作为独立加载指示器渲染（默认 `role="status"`）。 |
| `tip` | `ReactNode` | 指示器下方或旁边展示的加载提示文本或节点。 |
| `icon` | `ReactNode` | 替换内置动画图形的自定义加载指示器节点（未传时可继承 `ConfigProvider` 的 `loading`）。 |

### Loading Methods

`ref`（类型 `LoadingInstance`，即 `HTMLDivElement`）指向加载组件根 `div` 元素。

### LoadingOverlay Props

`LoadingOverlay` 通过 Portal 将加载遮罩挂载到已有 DOM 元素或全屏视口上。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `host` | 需要覆盖加载遮罩的目标宿主 DOM 元素；遮罩启用期间会将目标元素标记为 `aria-busy="true"`，释放后恢复该元素原有的 `aria-busy` 属性。 | `HTMLElement \| null`（必填） | - |
| `loading` | 是否激活并挂载遮罩层。 | `boolean` | `false` |
| `fullscreen` | 设为 `true` 时挂载到宿主所属文档 `body` 的全屏视口遮罩，并在激活期间锁定页面背景滚动。 | `boolean` | `false` |
| `background` | 自定义遮罩背景色（写入 `--c-loading-overlay-background-color`）。 | `string` | - |
| `type` | 加载指示器类型。 | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `size` | 加载指示器尺寸。 | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `radius` | 圆形指示器自定义半径。 | `string \| number` | - |
| `color` | 自定义指示器与文案颜色。 | `string` | - |
| `hideIcon` | 是否隐藏指示器图形。 | `boolean` | `false` |

### LoadingOverlay Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `tip` | `ReactNode` | 遮罩层内展示的加载说明文案或节点。 |

## Types

```ts
import {
  Loading,
  LoadingOverlay,
  type LoadingElement,
  type LoadingInstance,
  type LoadingOptions,
  type LoadingOverlayProps,
  type LoadingProps,
  type LoadingSize,
  type LoadingType,
} from '@cedar-design/ui-react'
```

```ts
export type LoadingElement = NonNullable<LoadingOverlayProps["host"]>
export type LoadingType = "circle" | "wave" | "cube" | "rect" | "disappear"
export type LoadingSize = ComponentSize | number
export type LoadingInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-loading-color` | `var(--c-primary-6)` | `background-color`, `color` |
| `--c-loading-directive-z-index` | `2000` | `z-index` |
| `--c-loading-indicator-size` | `20px` | `font-size` |
| `--c-loading-opacity` | `0.38` | `opacity` |
| `--c-loading-overlay-background-color` | `color-mix(in srgb, var(--c-sys-color-surface-default) 62%, transparent)` | `background` |
| `--c-loading-tip-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-loading-tip-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-loading-tip-margin` | `var(--c-sys-space-3) 0 0` | `margin` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-loading-color: var(--c-primary-6);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
