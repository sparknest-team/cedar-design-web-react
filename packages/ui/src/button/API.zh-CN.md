## API

从 `@cedar-design/ui-react/button` 导入 `Button`、`ButtonGroup` 及相关类型，从 `@cedar-design/ui-react/button/style` 导入样式。

### Button Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 八种语义状态色；省略时继承 `ButtonGroup`，无分组时使用 `'default'`。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `variant` | 视觉变体；省略时继承 `ButtonGroup`，默认回退到 `'outline'`。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | - |
| `size` | 按钮尺寸；依次读取 `Button`、`ButtonGroup`、`ConfigProvider` 的配置，最终回退为 `'md'`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `component` | 底层渲染标签；导航链接可使用 `component="a"` 配合 `href`。 | `'button' \| 'a'` | `'button'` |
| `htmlType` | 原生 `button` 元素的 `type` 属性。 | `'button' \| 'submit' \| 'reset'` | `'button'` |
| `href` | `component="a"` 时的目标链接地址；处于禁用或加载状态时会移除生效的 `href` 并阻止激活。 | `string` | - |
| `form` | 提交或重置按钮通过表单 `id` 关联外部原生表单。 | `string` | - |
| `formAction` | 覆盖该提交按钮触发的表单提交目标；在 React 19 中可传入函数作为该提交按钮的表单操作。 | `string \| ((formData: FormData) => void \| Promise<void>)` | - |
| `shape` | 按钮圆角形态；省略时继承 `ButtonGroup`，默认回退到 `'default'`。 | `'default' \| 'rounded' \| 'pill' \| 'circle'` | - |
| `block` | 是否撑满父容器可用宽度。 | `boolean` | `false` |
| `disabled` | 阻止按钮激活；省略时继承 `ButtonGroup`，显式传 `false` 可覆盖组的禁用状态。原生按钮同时遵循 `fieldset` 的禁用规则（含首个 `legend` 的例外）。 | `boolean` | - |
| `loading` | 显示等待反馈并阻止激活，同时将 `aria-busy` 设为 `true`。加载状态由调用方管理。 | `boolean` | `false` |
| `loadingMode` | 加载呈现方式：`'default'` 显示行内指示器，`'fill'` 遮盖按钮表面（同时为辅助技术保留可访问名称），`'line'` 显示底部进度线。 | `'default' \| 'fill' \| 'line'` | `'default'` |
| `loadingType` | 旋转加载指示器动画类型。 | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` |
| `loadingSize` | 加载指示器尺寸，接受尺寸名或像素值，默认跟随按钮尺寸（`'line'` 模式不使用此项）。 | `ComponentSize \| number`<br>`ComponentSize: 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `loadingColor` | 加载指示器颜色；`'line'` 模式仅读取此颜色配置。 | `string` | `'currentColor'` |
| `stacked` | 是否将图标堆叠排列在文案上方；省略时继承 `ButtonGroup`，默认 `false`。 | `boolean` | - |
| `color` | 自定义外观底色，可从 `ButtonGroup` 继承。 | `string` | - |
| `textColor` | 自定义文字颜色，可从 `ButtonGroup` 继承。 | `string` | - |
| `elevation` | 用于 `'default'` 外观的阴影层级；`true` 等同于 `1` 级，数值会取整并限制在 `0–24` 级。组内按钮由 `ButtonGroup` 统一管理阴影。 | `boolean \| number` | `false` |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `true` |
| `focusable` | 是否参与键盘焦点顺序；设为 `false` 后从顺序 `Tab` 导航中移除。 | `boolean` | `true` |
| `autofocus` | 组件级初始自动聚焦属性。 | `boolean` | `false` |
| `autoFocus` | React 原生初始自动聚焦属性。 | `boolean` | - |
| `aria-label` | 原生 ARIA 标签，透传到根节点；纯图标按钮请务必提供可访问名称。 | `string` | - |
| `aria-labelledby` | 关联外部标签元素 ID 的原生 ARIA 属性，透传到根节点。 | `string` | - |
| `aria-busy` | 原生忙碌状态 ARIA 属性；组件处于内部 `loading` 时自动设为 `true`。 | `Booleanish` | - |

### Button Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `icon` | `ReactNode` | 按钮图标节点；设置 `stacked` 时展示在文案上方。 |
| `children` | `ReactNode` | 按钮文案或自定义内容节点。加载时保留可访问名称，`loadingMode="fill"` 会遮盖可见文案。 |

### Button Events

禁用或加载状态下会阻止激活并移除生效的 `href`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void \| Promise<unknown>` | 以 React 鼠标事件通知原生激活，返回值不控制 `loading`。回调返回的 `Promise` 被拒绝时，按钮通过所属浏览器窗口报告异常；点击捕获或冒泡回调中同步再次触发同一个按钮时，按钮只激活一次，提交按钮也只提交一次。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的键盘按下回调。 |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的指针按下回调。 |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的触摸开始回调。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的聚焦回调。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | 绑定在实际 `button` 或 `a` 元素上的失焦回调。 |

### Button Methods

`ref`（类型 `ButtonInstance`，即 `HTMLButtonElement | HTMLAnchorElement`）指向实际渲染的原生 `button` 或 `a` 元素。

### ButtonGroup Props

`Button.Group` 与 `ButtonGroup` 指向同一按钮组组件，根节点默认 `role="group"`。子按钮上的显式配置可覆盖按钮组提供的默认值。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 组内子按钮继承的默认语义状态色。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `size` | 组内子按钮继承的默认尺寸；省略时继承 `ConfigProvider`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | 组内子按钮继承的默认视觉变体。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` |
| `shape` | 组内子按钮继承的默认圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `color` | 组内子按钮继承的默认底色。 | `string` | - |
| `textColor` | 组内子按钮继承的默认文字颜色。 | `string` | - |
| `disabled` | 组内子按钮的默认禁用状态；子按钮显式传入 `disabled={false}` 可单独启用。 | `boolean` | `false` |
| `stacked` | 组内子按钮的默认图标堆叠状态。 | `boolean` | `false` |
| `vertical` | 控制直属子按钮纵向（`true`）或横向（`false`）排列。 | `boolean` | `false` |
| `elevation` | 当变体为 `'default'` 且未禁用时，由按钮组统一提供阴影层级。 | `boolean \| number` | `false` |
| `aria-label` | 为按钮组（`role="group"`）提供可访问名称。 | `string` | - |
| `aria-labelledby` | 通过外部元素 ID 为按钮组（`role="group"`）命名。 | `string` | - |

### ButtonGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 按钮组内的子按钮节点；合并边框与圆角样式作用于组内直接相邻的按钮节点。 |

### ButtonGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 组内子按钮点击可沿标准 React 事件路径冒泡至按钮组根节点触发此回调。 |

### ButtonGroup Methods

`ref`（类型 `ButtonGroupInstance`）指向原生分组 `HTMLDivElement`，并附带只读的 `buttonGroupProvider` 属性用于查看当前生效的组配置。

## Types

```ts
import {
  Button,
  ButtonGroup,
  type ButtonGroupInstance,
  type ButtonGroupProps,
  type ButtonInstance,
  type ButtonLoadingMode,
  type ButtonProps,
  type ButtonShape,
  type ButtonVariant,
  type LoadingType,
} from '@cedar-design/ui-react'

import {
  type ButtonOwnProps,
} from '@cedar-design/ui-react/button'
```

```ts
export type ButtonVariant = (typeof buttonVariants)[number]
export type ButtonLoadingMode = (typeof buttonLoadingModes)[number]
export type ButtonInstance = HTMLButtonElement | HTMLAnchorElement
```

## CSS Variables

Button 保留 58 个外观变量。`{status}-color` 控制实心背景，`{status}-foreground-color` 控制 text/outline/tonal 的文字和图标，`{status}-tonal-color` 控制浅色背景。语义状态共用 `solid-text-color` 和 `solid-state-layer-color`；default/tertiary 前景与 primary/tertiary 状态层保留必要的主题差异。

尺寸统一使用 xs/sm/md/lg/xl。字号、过渡时长、焦点宽度与偏移、堆叠高度增量直接复用系统变量；按钮组与堆叠圆角共用 border-radius。四个状态透明度变量保留 hover/active 的差异。loading-duration 仅控制底部进度线；其他加载动画由 Loading 负责。内部变量与固定动画几何细节不再作为公共定制项。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-button-border-radius` | `var(--c-sys-control-border-radius)` | `border-bottom-left-radius`, `border-bottom-right-radius`, `border-radius`, `border-top-left-radius`, `border-top-right-radius` |
| `--c-button-border-width` | `var(--c-sys-control-border-width)` | `border-left`, `border-right`, `border-top`, `border-width`, `margin-left`, `margin-right`, `margin-top` |
| `--c-button-box-shadow` | `none` | `box-shadow` |
| `--c-button-content-gap` | `var(--c-sys-space-3)` | `gap` |
| `--c-button-danger-color` | `var(--c-sys-color-status-danger)` | `background-color`, `border-color`, `color` |
| `--c-button-danger-color-disabled` | `color-mix(in srgb, var(--c-button-danger-color) 42%, var(--c-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--c-button-danger-foreground-color` | `var(--c-button-danger-color)` | `background-color`, `color` |
| `--c-button-danger-standard-text-color` | `var(--c-button-danger-foreground-color)` | `color` |
| `--c-button-danger-tonal-color` | `color-mix(in srgb, var(--c-button-danger-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-button-default-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-button-default-foreground-color` | `var(--c-sys-color-content-primary)` | `background-color`, `color` |
| `--c-button-default-standard-text-color` | `var(--c-button-default-foreground-color)` | `color` |
| `--c-button-default-state-layer-color` | `var(--c-sys-color-content-on-default)` | `background-color` |
| `--c-button-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-button-default-tonal-color` | `color-mix(in srgb, var(--c-button-default-foreground-color) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--c-button-color-disabled` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-button-disabled-solid-text-color` | `var(--c-sys-color-content-on-dark)`<br>`rgba(255, 255, 255, 0.3)` (`:root[cedar-theme='dark']`) | `color` |
| `--c-button-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-button-color-focus` | `var(--c-sys-color-accent)` | 组件样式 |
| `--c-button-focus-ring-color` | `var(--c-sys-focus-ring-color)` | `outline` |
| `--c-button-focus-ring-offset` | `var(--c-sys-focus-ring-offset)` | `outline-offset` |
| `--c-button-focus-ring-width` | `var(--c-sys-focus-ring-width)` | `outline` |
| `--c-button-info-color` | `var(--c-sys-color-status-info)` | `background-color`, `border-color`, `color` |
| `--c-button-info-color-disabled` | `color-mix(in srgb, var(--c-button-info-color) 42%, var(--c-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--c-button-info-foreground-color` | `var(--c-button-info-color)` | `background-color`, `color` |
| `--c-button-info-standard-text-color` | `var(--c-button-info-foreground-color)` | `color` |
| `--c-button-info-tonal-color` | `color-mix(in srgb, var(--c-button-info-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-button-lg-height` | `var(--c-sys-control-height-md)` | `height`, `min-width`, `width` |
| `--c-button-lg-padding` | `0 var(--c-sys-space-7)` | `padding` |
| `--c-button-loading-duration` | `1s` | `animation` |
| `--c-button-loading-line-height` | `3px` | `height` |
| `--c-button-md-height` | `var(--c-sys-control-height-sm)` | `height`, `min-height`, `min-width`, `width` |
| `--c-button-md-padding` | `0 var(--c-sys-space-6)` | `padding` |
| `--c-button-outline-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-button-plain-state-opacity-active` | `var(--c-sys-state-plain-opacity-active)` | `opacity` |
| `--c-button-plain-state-opacity-hover` | `var(--c-sys-state-plain-opacity-hover)` | `opacity` |
| `--c-button-primary-color` | `var(--c-sys-color-action-primary)` | `background-color`, `border-color`, `color` |
| `--c-button-primary-color-disabled` | `color-mix(in srgb, var(--c-button-primary-color) 42%, var(--c-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--c-button-primary-foreground-color` | `var(--c-button-primary-color)` | `background-color`, `color` |
| `--c-button-primary-standard-text-color` | `var(--c-button-primary-foreground-color)` | `color` |
| `--c-button-primary-state-layer-color` | `var(--c-button-solid-state-layer-color)` | `background-color` |
| `--c-button-primary-tonal-color` | `color-mix(in srgb, var(--c-button-primary-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-button-secondary-color` | `var(--c-sys-color-status-secondary)` | `background-color` |
| `--c-button-secondary-foreground-color` | `var(--c-sys-color-content-secondary)` | `background-color`, `color` |
| `--c-button-secondary-standard-text-color` | `var(--c-button-secondary-foreground-color)` | `color` |
| `--c-button-secondary-tonal-color` | `color-mix(in srgb, var(--c-button-secondary-foreground-color) var(--c-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--c-button-sm-height` | `var(--c-sys-control-height-xs)` | `height`, `min-width`, `width` |
| `--c-button-sm-padding` | `0 var(--c-sys-space-5)` | `padding` |
| `--c-button-solid-state-layer-color` | `var(--c-sys-color-content-on-dark)` | `background-color` |
| `--c-button-solid-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-button-stacked-gap` | `var(--c-sys-space-2)` | `gap`, `min-height`, `min-width` |
| `--c-button-state-layer-color` | `var(--c-sys-color-surface-page)` | `background-color` |
| `--c-button-state-opacity-active` | `var(--c-sys-state-opacity-active)` | `opacity` |
| `--c-button-state-opacity-hover` | `var(--c-sys-state-opacity-hover)` | `opacity` |
| `--c-button-success-color` | `var(--c-sys-color-status-success)` | `background-color`, `border-color`, `color` |
| `--c-button-success-color-disabled` | `color-mix(in srgb, var(--c-button-success-color) 42%, var(--c-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--c-button-success-foreground-color` | `var(--c-button-success-color)` | `background-color`, `color` |
| `--c-button-success-standard-text-color` | `var(--c-button-success-foreground-color)` | `color` |
| `--c-button-success-tonal-color` | `color-mix(in srgb, var(--c-button-success-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-button-tertiary-color` | `var(--c-sys-color-status-tertiary)` | `background-color` |
| `--c-button-tertiary-foreground-color` | `var(--c-sys-color-content-tertiary)` | `background-color`, `color` |
| `--c-button-tertiary-standard-text-color` | `var(--c-button-tertiary-foreground-color)` | `color` |
| `--c-button-tertiary-state-layer-color` | `var(--c-sys-color-content-on-bright)`<br>`var(--c-sys-color-content-on-dark)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-button-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-button-tertiary-tonal-color` | `color-mix(in srgb, var(--c-button-tertiary-foreground-color) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--c-button-warning-color` | `var(--c-sys-color-status-warning)` | `background-color`, `border-color`, `color` |
| `--c-button-warning-color-disabled` | `color-mix(in srgb, var(--c-button-warning-color) 42%, var(--c-sys-color-surface-default))` | `background-color`, `border-color`, `color` |
| `--c-button-warning-foreground-color` | `var(--c-button-warning-color)` | `background-color`, `color` |
| `--c-button-warning-standard-text-color` | `var(--c-button-warning-foreground-color)` | `color` |
| `--c-button-warning-tonal-color` | `color-mix(in srgb, var(--c-button-warning-foreground-color) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-button-xl-height` | `var(--c-sys-control-height-xl)` | `height`, `min-width`, `width` |
| `--c-button-xl-padding` | `0 var(--c-sys-space-8)` | `padding` |
| `--c-button-xs-height` | `calc(var(--c-sys-control-height-xs) - 4px)` | `height`, `min-width`, `width` |
| `--c-button-xs-padding` | `0 var(--c-sys-space-4)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-button-border-radius: var(--c-sys-control-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
