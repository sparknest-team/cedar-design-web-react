## 链接 API

从 `@cedar-design/ui-react/link` 导入 `Link`、`LinkProps`、`LinkInstance` 和 `LinkUnderline`，从 `@cedar-design/ui-react/link/style` 导入样式。

### Link 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `href` | `string` | - | 目标跳转地址；禁用或加载期间会暂时移除有效 `href` 直至恢复可用。 |
| `target` | `HTMLAttributeAnchorTarget` | - | 浏览上下文目标，透传给原生 `a` 元素（禁用或加载期间暂停生效）。 |
| `rel` | `string` | - | 链接关系属性，透传给原生 `a` 元素（禁用或加载期间暂停生效）。 |
| `download` | `boolean \| string` | - | 下载属性，透传给原生 `a` 元素。 |
| `disabled` | `boolean` | `false` | 禁用状态下不会执行导航或触发 `onClick` 回调，同时移出 `Tab` 焦点顺序并移除有效跳转地址，恢复可用后重新生效。 |
| `loading` | `boolean` | `false` | 加载状态下展示旋转指示器、设置 `aria-busy`，且同样阻止导航与 `onClick`、移出 `Tab` 顺序并移除有效跳转地址。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 链接字号与图标尺寸。 |
| `status` | `SemanticStatus` | `'default'` | 链接语义状态颜色。 |
| `hoverable` | `boolean` | `false` | 悬停时是否显示底色背景反馈。 |
| `underline` | `'always' \| 'hover' \| 'none'` | `'none'` | 下划线显示策略（常显、仅悬停显示或不显示）。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 链接文本或内联子节点内容。 |
| `icon` | `boolean \| ReactNode` | 设为 `true` 时展示内置装饰链接图标，也可传入自定义图标节点（`loading` 期间统一显示加载图标）。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | 点击链接时触发；处于 `disabled` 或 `loading` 状态时阻止默认跳转且不会调用该回调。 |

### 实例引用

`ref`（类型 `LinkInstance`，即 `HTMLAnchorElement`）指向原生 `a` 链接元素。
