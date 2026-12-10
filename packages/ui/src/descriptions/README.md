# Descriptions 描述列表

使用 `data` 提供数据，或用 `Descriptions.DescriptionsItem` 声明条目。标题为表格提供可访问名称，可以用 `aria-label` 或 `aria-labelledby` 指定。

`column` 支持响应式断点，`span` 表示单个字段占用的列数。列数和跨度使用正整数。水平和垂直布局分别使用行表头和列表头，行内自适应布局允许内容随宽度换行。用 `align` 分别设置标签和值的对齐方式。数据渲染函数始终收到原始索引。
