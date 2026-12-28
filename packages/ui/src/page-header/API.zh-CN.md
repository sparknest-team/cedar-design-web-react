## API

从 `@cedar-design/ui-react/page-header` 导入 `PageHeader`，从 `@cedar-design/ui-react/page-header/style` 导入样式。

### PageHeader Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `showBack` | 是否显示原生返回按钮。 | `boolean` | `false` |
| `backButtonAriaLabel` | 自定义返回按钮的无障碍名称（`aria-label`），未设置时回退到当前语言环境的“返回 / Back”文案。 | `string` | `-` |

### PageHeader Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 页头主标题内容。需要文档标题语义时，可传入正确层级的标题元素。 |
| `subtitle` | `ReactNode` | 页头副标题内容。 |
| `avatar` | `ReactNode` | 标题前的前置头像或标识节点。 |
| `extra` | `ReactNode` | 主行右侧的附加操作区。 |
| `back` | `ReactNode` | 自定义返回按钮内的图标内容（`showBack` 开启时生效）。 |
| `header` | `ReactNode` | 页头顶栏内容，常用于放置面包屑等导航。 |
| `children` | `ReactNode` | 标题下方的说明或主体内容区。 |
| `footer` | `ReactNode` | 页头底部附加内容或操作区。 |

### PageHeader Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onBack` | `MouseEventHandler<HTMLButtonElement>` | 点击返回按钮时触发，接收激活事件，返回导航目标由调用方决定。 |

### PageHeader Methods

`ref`（`PageHeaderInstance`）指向页头的外层根 `HTMLDivElement` 元素。

## Types

```ts
import {
  PageHeader,
  type PageHeaderInstance,
  type PageHeaderProps,
  type PageHeaderSlots,
} from '@cedar-design/ui-react'
```

```ts
export type PageHeaderInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-page-header-back-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-page-header-back-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-page-header-back-hover-size` | `30px` | `height`, `width` |
| `--c-page-header-back-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-page-header-content-margin-top` | `var(--c-sys-space-7)` | `margin-top` |
| `--c-page-header-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-page-header-footer-margin-top` | `var(--c-sys-space-7)` | `margin-top` |
| `--c-page-header-item-gap` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-page-header-row-gap` | `var(--c-sys-space-5)` | `margin-bottom` |
| `--c-page-header-subtitle-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-page-header-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-page-header-title-font-size` | `var(--c-font-size-title-2)` | `font-size` |
| `--c-page-header-title-font-weight` | `600` | `font-weight` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-page-header-back-color: var(--c-sys-color-content-secondary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
