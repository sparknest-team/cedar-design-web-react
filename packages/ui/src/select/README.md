# Select

[API 参考](./API.zh-CN.md)

[按章节阅读示例](./EXAMPLES.zh-CN.md)

`emptyValues` 可指定代表未选中的模型值。Form.Item 的必填校验优先使用字段配置。[表单字段空值覆盖示例](./__demos__/SelectEmptyValues.zh-CN.tsx)

在 `Select.Option` 上通过 `icon` 和 `suffix` 展示选项图标和尾部内容。在 `Select.OptGroup` 上通过 `renderLabel` 自定义分组标题。选项的纯文本标签用于搜索和选中后的字段展示。

[完整示例](./__demos__/SelectDemo.zh-CN.tsx)

使用 `defaultValue` 时，在直接编辑、弹层编辑和阅读态之间切换会保留已提交的选项。启用回退选项后，即使当前选项列表不再包含该记录，字段也会沿用上次显示的标签。

直接编辑时，可用 `renderClearIcon` 自定义清空操作。将 `buttonProps` 展开到按钮上即可保留可访问名称和清空行为。已选的禁用项会保留。

用 `renderSelected()` 替换整个已选区域，包括多选标签。单选输入搜索词时暂时隐藏自定义内容，清空选项后恢复空字段。 [已选数量示例](./__demos__/SelectedSummary.zh-CN.tsx)

直接编辑时，可用 `loadingIcon` 替换字段的加载图标。设置 `loadingMode="line"` 后显示加载线并保留菜单触发按钮。[加载状态示例](./__demos__/LoadingIndicator.zh-CN.tsx)

通过 `renderTrigger({ buttonProps, value, text, open })` 可将直接编辑字段替换为按钮。将 `buttonProps` 展开到按钮上，可关联菜单并保留键盘导航。该按钮可打开列表，适用于无需输入搜索词的场景。[自定义触发按钮示例](./__demos__/SelectPresentationSlots.zh-CN.tsx)

单击或双击编辑时，先通过显示已提交值的字段进入编辑器。自定义触发按钮位于编辑器内，关闭编辑器后焦点回到原字段。

设置 `openTriggerTarget="icon"` 后，可在菜单收起时先输入搜索词。打开菜单时应用搜索词，并发起远程搜索。

将 `filterable` 设为 `{ retainInputValue: true }` 可在菜单收起后继续显示搜索词。默认在菜单实际收起时重置搜索词。[搜索词保留示例](./__demos__/SelectFilterableCities.zh-CN.tsx)

## 实例聚焦与远程选项刷新

`focus()` 在直接模式聚焦输入框，弹层关闭时聚焦入口，打开后聚焦编辑器。`blur()` 移出当前字段的焦点。`refresh()` 重新请求远程选项，加载失败时可通过 `fallbackOption` 保留已选 ID 的名称。 [查看中英文示例](#components/select)

关闭候选会取消尚未发出的搜索。`refresh()` 重试上次实际发出的查询。弹层保持打开时，刷新不会提前发出或消费等待中的用户查询。 [查看中英文搜索取消示例](#components/select)

## 使用输入法搜索

直接编辑和弹层编辑都在确认组词候选后才更新查询。组词期间 Enter 和 Escape 留给输入法。直接编辑的面板关闭、字段切换只读或受控查询被替换时，旧组词会被丢弃。 [允许搜索示例](./__demos__/SelectFilterableCities.zh-CN.tsx)
