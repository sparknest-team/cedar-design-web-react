# TreeSelect 树选择器

[API 参考](./API.zh-CN.md)

左右方向键遵循当前焦点控件的阅读方向。通过 Portal 渲染且 DOM 未指定方向时，使用 ConfigProvider 提供的方向。RTL 下，左键展开分支或进入第一个子项，右键收起分支或返回父项。

从 `@cedar-design/ui-react/tree-select` 导入组件，从 `@cedar-design/ui-react/tree-select/style` 导入样式。

通过 `data` 提供有层级的选项，`selectable="leaf"` 限制只选叶子。启用 `filterable` 后可输入站点名称，再用方向键定位、Enter 选择。示例用 `labelInValue` 同时取得站点标识和名称。

设置 `editMode="click"` 或 `"dblclick"` 可在弹层编辑。`needConfirm` 开启后，确认时才更新字段，Escape 取消草稿。

多选时，正数 `maxTagCount` 限制字段内显示的标签数，其余选项以 `+N` 显示。移除可见标签后，下一个已选项会补上。

`size` 和 `status` 默认继承表单。设置 `border={false}` 使用标准样式；设置 `loading` 和 `loadingMode="line"` 在线条上显示加载状态。

受控用法可通过 `onValueChange` 更新选中值。如果同时提供 `onChange`，两个回调依次收到相同的值。需要确认时，取消草稿不会触发这两个回调。

用 `prefix`、`suffix` 添加字段内容，`renderLabel` 自定义每个已选站点的显示，`renderSelected` 替换整组选中内容。`renderArrowIcon` 接收输入焦点和面板展开状态；可搜索面板展开后显示 `renderSearchIcon`。自定义清空按钮时将 `renderClearIcon` 提供的 `buttonProps` 展开到按钮上。`loadingIcon` 用于字段，`renderLoader` 用于面板。

## 下拉面板

`renderTreeLabel(node, status)` 与 `renderTreeExtra(node, status)` 接收原始节点、选中与勾选状态、展开及加载状态。标签返回 `null` 时显示映射的节点名称。鼠标移到可用节点后，可直接按 Enter 选择。

使用 `header` 和 `footer` 放置面板内容。空数据或搜索无匹配时默认隐藏两者，可分别用 `showHeaderOnEmpty`、`showFooterOnEmpty` 保留。`empty` 自定义空结果，`renderLoader` 自定义加载内容。`dropdownClassName` 与 `dropdownStyle` 设置面板外观；`scrollbar={false}` 使用原生滚动。

## 触发器

`openTriggerTarget="icon"` 使点击箭头展开面板。输入框仍支持输入筛选，以及用 Enter 或上下方向键展开。`renderTrigger` 可替换默认字段，将回调提供的 `triggerProps` 展开到可聚焦的原生按钮上，使实例方法、表单标签和树的键盘导航作用于该按钮。`text` 是当前选中项的显示文本。

通过组件的 `triggerProps` 配置弹层定位、宽度、关闭行为和 `unmountOnClose`。`popupContainer` 由 TreeSelect 顶层指定。

## 完整示例

- [选择配送站点](__demos__/TreeSelectDemo.zh-CN.tsx)
- [自定义仓库选择按钮](__demos__/TreeSelectTriggerDemo.zh-CN.tsx)

使用 `dropdownClassName` 为弹层设置主题。

| CSS 变量 | 作用 |
| --- | --- |
| `--c-tree-select-popup-padding-left`、`--c-tree-select-popup-padding-right` | 树列表行内起始与结束内边距，随阅读方向切换 |
| `--c-tree-select-popup-padding-vertical` | 弹层上下内边距，有页眉或页脚时留在列表一侧 |
| `--c-tree-select-option-border-radius` | 选项行圆角 |
| `--c-tree-select-option-background-color-active` | 未选中可用行的悬停和键盘定位背景 |
| `--c-tree-select-highlight-font-weight` | 自定义标签中 `.c-tree-select-highlight` 文本的字重 |

## 使用输入法搜索

使用输入法搜索时，组词期间的文本留在输入框，确认候选后才发出 `onInputValueChange` 和 `onSearch`。组词期间按 Enter 保留给输入法。 [按城市查找码头](__demos__/TerminalSearch.zh-CN.tsx)
