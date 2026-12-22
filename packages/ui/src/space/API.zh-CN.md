## API

从 `@cedar-design/ui-react/space` 导入 `Space`、`SpaceProps` 和 `SpaceInstance`，从 `@cedar-design/ui-react/space/style` 导入样式。

### Space Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 间距大小。可使用预设尺寸、非负像素数字、CSS 长度，或按 `[行间距, 列间距]` 传入二元组。无效值会回退为 `'md'` 并在开发环境发出警告。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number \| string \| [number \| string, number \| string]` | `'md'` |
| `direction` | 排列方向，按行（`'row'`）或按列（`'column'`）布置。横向排列的起点遵循原生阅读方向（LTR / RTL）。 | `'row' \| 'column'` | `'row'` |
| `align` | 交叉轴对齐方式。省略时，`direction="row"` 默认取 `'center'`，`direction="column"` 默认取 `'stretch'`。 | `'flex-start' \| 'flex-end' \| 'center' \| 'baseline' \| 'stretch'` | - |
| `justify` | 主轴对齐方式。 | `'flex-start' \| 'flex-end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'flex-start'` |
| `wrap` | 是否允许子项自动换行。 | `boolean` | `false` |
| `block` | 是否使用块级弹性容器布局；设为 `false` 时使用行内布局。 | `boolean` | `true` |

### Space Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `split` | `ReactNode` | 在相邻有效子项之间插入的分隔内容；最后一项之后不会插入尾部分隔符。 |
| `children` | `ReactNode` | 需要排列的子项内容（会自动展开 `Fragment` 并忽略纯空白字符串）。 |

### Space Methods

`ref`（类型为 `SpaceInstance`）指向原生的间距容器 `HTMLDivElement` 元素。

## Types

```ts
import {
  Space,
  type SpaceAlign,
  type SpaceDirection,
  type SpaceInstance,
  type SpaceJustify,
  type SpaceProps,
  type SpaceSize,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-space-size-lg-column-gap` | `var(--c-sys-space-5)` | 组件样式 |
| `--c-space-size-lg-row-gap` | `var(--c-sys-space-6)` | 组件样式 |
| `--c-space-size-md-column-gap` | `var(--c-sys-space-4)` | 组件样式 |
| `--c-space-size-md-row-gap` | `var(--c-sys-space-5)` | 组件样式 |
| `--c-space-size-sm-column-gap` | `var(--c-sys-space-3)` | 组件样式 |
| `--c-space-size-sm-row-gap` | `var(--c-sys-space-4)` | 组件样式 |
| `--c-space-size-xl-column-gap` | `var(--c-sys-space-6)` | 组件样式 |
| `--c-space-size-xl-row-gap` | `var(--c-sys-space-8)` | 组件样式 |
| `--c-space-size-xs-column-gap` | `var(--c-sys-space-2)` | 组件样式 |
| `--c-space-size-xs-row-gap` | `var(--c-sys-space-2)` | 组件样式 |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-space-size-lg-column-gap: var(--c-sys-space-5);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
