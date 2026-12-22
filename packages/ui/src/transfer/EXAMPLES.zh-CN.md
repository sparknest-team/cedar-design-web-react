两栏布局的多选组件。勾选左侧选项后会即时加入右侧，右侧选项可以直接移除。

`disabled` 和 `readOnly` 缺省时继承 FormItem / Form；显式 `false` 可覆盖对应状态。两种状态都阻止迁移、排序、重命名和自定义标题的清空操作。只读时异步选项仍可加载供查看。目标列表从空变为非空后，启用的拖拽排序会随列表创建。

列表项使用各自的复选框或操作按钮，不额外增加无操作的列表行焦点。图标清空和目标操作菜单使用带本地化名称的原生按钮。

在 FormItem 中，未显式指定标签 `htmlFor` 时穿梭框组会关联 FormItem 标签；调用方的 `aria-label` 或 `aria-labelledby` 优先。表单错误描述关联到穿梭框组，不会重复附加到每个内部选项；调用方传入的 `role` 和 `aria-describedby` 会保留。同一 FormItem 有多个字段时，建议分别使用 FormItem 或显式指定各字段名称。

目标值不在当前 `data` 中时，右侧仍显示目标项的 `label`；未提供 `label` 时显示 `value`。数据更新本身不会改变模型。缺失项无法从当前 `data` 推断 `disabled` 或 `required`；需要这些限制时，应确保相应选项仍在 `data` 中。

## 基础示例

### 基础用法

数据穿梭框的基本用法。

<demo src="./__demos__/PickReports.zh-CN.tsx"></demo>

## 搜索与数据结构

### 搜索

通过 `sourceFilterable`、`targetFilterable` 分别开启两侧搜索，通过 `filter` 自定义过滤逻辑；也可使用 `showSearch` 同时开启两侧搜索。

目标列表筛选后拖拽，只调整可见项在完整目标序列中的位置；隐藏的必选项、暂不在候选数据中的已选项及其自定义元数据都会保留。

<demo src="./__demos__/SearchTransferReports.zh-CN.tsx"></demo>

### 分组与拖拽

选项通过 `group` 分组、`tip` 展示说明。设置 `targetDraggable` 后可以拖拽调整右侧顺序；设置 `targetOperation="menu"` 后，右侧菜单支持重命名、左右冻结、取消冻结和删除，并可通过 `targetActions` 追加自定义弹窗操作。默认的 `remove` 模式仍显示删除图标。

<demo src="./__demos__/GroupDeliveryReports.zh-CN.tsx"></demo>

右侧状态由一个有序对象数组完整表达：

```tsx
const [value, setValue] = useState([
  { value: "id", label: "编号", fixed: "left" as const },
  { value: "name", label: "名称" },
]);
```

### 树型穿梭框

通过 `renderSource` 与 `renderTarget` 自定义面板渲染可以实现树型穿梭框。

<demo src="./__demos__/TreeReportSelection.zh-CN.tsx"></demo>

## 内容定制

### 自定义选项渲染

通过 `renderItem` 自定义选项的渲染内容。

<demo src="./__demos__/RenderReportOptions.zh-CN.tsx"></demo>

### 自定义标题栏

通过 `renderSourceTitle`、`renderTargetTitle` 自定义标题栏的渲染内容。

<demo src="./__demos__/ReportTransferHeader.zh-CN.tsx"></demo>

## 大数据

### 大数据

通过 `virtualScroll` 开启虚拟滚动，可流畅处理大量选项。

<demo src="./__demos__/VirtualReportTransfer.zh-CN.tsx"></demo>
