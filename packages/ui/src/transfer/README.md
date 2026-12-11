# Transfer 穿梭框

从 `@cedar-design/ui-react/transfer` 导入组件和类型，从 `@cedar-design/ui-react/transfer/style` 导入独立样式。

| 属性 | 行为 |
| --- | --- |
| `data` | 候选数组或加载函数。加载函数接收查询文本与含有 `signal` 的上下文。新查询会取消旧请求。用 `onLoadError` 接收加载错误。 |
| `value`、`defaultValue`、`onChange` | 每个目标项保存 `value`，可选 `label` 和 `fixed`。受控值允许为 null，数字键和字符串键分别匹配。已选项即使不在当前远程结果中也会保留。 |
| `showSelected`、`showSelectAll` | 两者默认开启。筛选后，全选作用于全部匹配且可勾选的候选项，包括虚拟列表视口之外的项。 |
| `showSearch`、`sourceFilterable`、`targetFilterable` | 为两栏或单栏开启搜索。用 `filter(query, item, side)` 自定义匹配规则，`onSearch` 接收查询与栏位。两栏各有对应的 FilterPlaceholder 和 SearchProps 属性。 |
| `sourceTitle`、`targetTitle`、`title`、`clearText` | 设置面板标题与清空按钮文字。传入空字符串作为 clearText 时显示带本地化可访问名称的图标按钮。 |
| `virtualScroll`、`targetDraggable` | 长列表可按视口渲染。同时开启目标拖拽时，来源栏继续按视口渲染，目标栏渲染完整列表以支持拖拽。拖动筛选结果只调整可见目标的顺序。 |
| `targetOperation`、`targetActions` | 默认提供移除按钮。设为 `"menu"` 可重命名、冻结到两端、取消冻结和移除，也可加入自定义操作。用 `onRename` 和 `onTargetAction` 接收事件。 |
| `renderSource`、`renderTarget` | 自定义非空面板，接收全部筛选结果、已选键和选择回调。用 `renderItem` 定制单行，或用 `renderSourceTitle`、`renderTargetTitle` 定制标题。 |
| `renderSourceTitle` / `renderTargetTitle` | 标题回调中的 `onClear` 清除本面板全部可移动项，包括被搜索隐藏的项。必选项、禁用项和本面板数据之外的已选键会保留。 |
| `editMode`、`openTriggerTarget` | 支持直接、单击或双击编辑。可选择字段或图标触发。弹层内的选择和重命名先修改草稿，确认后触发 onChange。 |
| `open`、`defaultOpen`、`onOpenChange`、`popupContainer` | 控制编辑器的展开状态与挂载位置。用 `beforeCommit` 审核提交，拒绝后可以继续编辑。 |
| `readPretty`、`renderRead`、`emptyValues`、`emptyText` | 阅读模式展示目标项标签或键，可自定义输出和空值文案。 |
| `clearable`、`emptyValue` | 弹层清空操作可使用自定义空值或工厂函数。目标栏标题中的清空操作移除可移除项，保留必选项和禁用项。 |
| `disabled`、`readOnly` | 可从表单继承。面板及其自定义标题回调都遵守字段的编辑状态。 |

[可直接复制的中文示例](./__demos__/TransferDemo.zh-CN.tsx)

通过组件 ref 调用 `refresh(): Promise<void>` 可以重新请求当前候选侧的搜索词。编辑面板关闭时仍可刷新；重新打开会恢复空搜索。禁用或阅读模式下会跳过请求。实例类型 `TransferInstance` 可从包根或 `@cedar-design/ui-react/transfer` 导入。
