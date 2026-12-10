# Color 颜色字段

从 `@cedar-design/ui-react/color` 导入 `Color`，并引入 `@cedar-design/ui-react/color/style`。默认触发器是按钮，可用 Tab 聚焦，用 Enter 或空格打开。用 `aria-label` 为独立字段命名。表单可以通过 `id` 将标签关联到按钮。

[完整受控示例](./__demos__/ColorFieldDemo.zh-CN.tsx)

## 编辑与提交

- `value` 控制当前值，即使显式传入 `undefined` 也由父组件控制。非受控字段使用 `defaultValue` 初始化。
- 默认直接编辑颜色。`editMode="click"` 或 `"dblclick"` 在弹层中保留草稿，取消会丢弃修改，确认后通过 `onChange` 返回新值。
- `clearable` 在编辑弹层中提供清空按钮。`emptyValue` 可以是字符串、`null` 或返回清空值的函数。省略时清空恢复 `defaultValue`，无默认值时返回 `undefined`。
- 已修改的草稿确认时会经过 `beforeCommit`。返回 `false` 可保留草稿继续编辑。异步校验期间父组件改值会取消本次提交，可通过第三个参数的 `signal` 观察取消。
- `disabled` 和 `readOnly` 分别继承表单状态。显式传入 `false` 可以覆盖对应状态。`readPretty` 切换到阅读态，`emptyText` 指定空值文案，`renderRead` 自定义显示。

直接编辑时可用 `open` 和 `onOpenChange` 控制调色面板，或用 `defaultOpen` 设置初始状态。`popupContainer` 指定面板容器。字段显式配置优先于 `colorPickerProps.triggerProps` 中的对应配置。[受控调色面板示例](__demos__/ColorControlledPanel.zh-CN.tsx)

使用 `onValueChange` 回填受控值。同时传入两个回调时，先触发 `onValueChange(value)`，再触发 `onChange(value)`。

[API 参考](API.zh-CN.md)
