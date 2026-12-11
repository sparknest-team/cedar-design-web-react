## Result API

从 `@cedar-design/ui-react/result` 导入 `Result`、`ResultProps`、`ResultStatus` 和 `ResultInstance`。样式入口为 `@cedar-design/ui-react/result/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` | 结果状态类型，控制内置图形与语义样式 |
| `imageSize` | `number \| string` | `-` | 控制内置图形尺寸；纯数字（或整数字符串）按像素（`px`）归一化处理，并传递给 `icon` 渲染函数 |
| `animation` | `boolean` | `true` | 是否开启内置图形动画 |

### 渲染属性

内置图形默认作为装饰处理（`aria-hidden="true"`）；提供自定义 `icon` 时不自动标记隐藏，由应用自行决定其可访问名称。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 结果标题内容 |
| `subtitle` | `ReactNode` | 附加说明内容 |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | 自定义图标节点或渲染函数；函数形式接收格式化后的 `size` |
| `extra` | `ReactNode` | 操作区内容 |
| `children` | `ReactNode` | 正文补充内容 |

### 实例引用

`ref`（类型 `ResultInstance`）指向根 `HTMLDivElement`。
