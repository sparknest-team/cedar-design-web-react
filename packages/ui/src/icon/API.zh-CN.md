## API

从 `@cedar-design/ui-react/icon` 导入 `Icon`、`IconProvider`、`IconProps` 和 `IconInstance`，并同时导入 `@cedar-design/ui-react/icon/style` 样式入口。`Icon` 渲染原生 `span` 并透传标准 HTML 属性。

### Icon Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `name` | 短横线命名（kebab-case）的图标名，从最近的 `IconProvider` 注册表中查找对应图形组件；若同时传入 `children` 则优先渲染 `children`，名称未注册时渲染空 `span`。 | `string` | - |
| `size` | 图标字号尺寸；数字和数值字符串按像素（`px`）处理，也可传入其他 CSS 长度值。 | `number \| string` | - |
| `color` | 图标颜色；使用 `currentColor` 的 SVG 会自动继承该颜色。 | `string` | - |
| `rotate` | 静态旋转角度（单位为度 `deg`）。 | `number` | - |
| `spin` | 是否开启持续旋转动画；内置旋转动画遵循系统的减少动态效果（`prefers-reduced-motion: reduce`）设置。 | `boolean` | `false` |
| `transition` | 切换不同 `name` 图标时的过渡动画时长（毫秒，支持数字或数值字符串）；减少动态效果开启或存在显式 `children` 时直接切换。 | `number \| string` | `0` |
| `animationClass` | 替换 `name` 切换过渡期间默认应用的动画类名（默认 `'c-icon--shrinking'`）。 | `string` | - |
| `role` | 原生 ARIA 角色；独立传达信息的图形请设为 `role="img"` 并搭配可访问名称。 | `AriaRole` | - |
| `aria-label` | 独立信息性图标的可访问名称。 | `string` | - |
| `aria-labelledby` | 关联外部文本元素 ID 为独立图标命名。 | `string` | - |
| `aria-hidden` | 按钮等交互控件内的纯装饰图标请设为 `aria-hidden="true"`，并由外层按钮本身提供操作名称。 | `Booleanish` | - |

### Icon Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入已导入的 SVG 组件等自定义图形节点，优先级高于 `name`。 |

### Icon Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | 接收实际 `span` 或其 DOM 后代内的点击事件；通过 Portal 渲染到其他容器的控件仍独立处理自己的点击。 |

### Icon Methods

`ref`（类型 `IconInstance`，即 `HTMLSpanElement`）指向图标根 `span` 元素。

### IconProvider Props

`IconProvider` 将图标组件映射表作用于其 React 后代子树。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `icons` | 图标注册映射表；例如键名 `IconCheckCircle`（或库别名 `CIconCheckCircle`）可匹配 `<Icon name="check-circle" />`。 | `Readonly<Record<string, ComponentType>>`（必填） | - |

### IconProvider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 消费该图标注册表的 React 子树节点。 |

## Types

```ts
import {
  Icon,
  IconProvider,
  type IconInstance,
  type IconProps,
} from '@cedar-design/ui-react'
```

```ts
export type IconInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-icon-size` | `inherit` | `font-size` |
| `--c-icon-spin-duration` | `1s` | `animation` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-icon-size: inherit;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 prefers-reduced-motion: reduce：保留内容与状态反馈，关闭装饰性旋转、扫光和波纹。Icon 名称切换直接显示最新值并取消未结束阶段，CSS与JS时长保持一致；自定义动画类由调用方负责适配。自定义动画应遵循用户的减少动态效果偏好。
