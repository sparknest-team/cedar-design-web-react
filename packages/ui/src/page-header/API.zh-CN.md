## 页头 API

从 `@cedar-design/ui-react/page-header` 导入 `PageHeader`，从 `@cedar-design/ui-react/page-header/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showBack` | `boolean` | `false` | 是否显示原生返回按钮。 |
| `backButtonAriaLabel` | `string` | `-` | 自定义返回按钮的无障碍名称（`aria-label`），未设置时回退到当前语言环境的“返回 / Back”文案。 |

### 渲染属性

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

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onBack` | `MouseEventHandler<HTMLButtonElement>` | 点击返回按钮时触发，接收激活事件，返回导航目标由调用方决定。 |

### 实例引用

`ref`（`PageHeaderInstance`）指向页头的外层根 `HTMLDivElement` 元素。
