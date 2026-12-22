多选时，`inline` 下拉只显示选项；已选内容、单项移除和清空由输入框承担。确认式编辑面板保留“已选／清空”，选择为草稿，确认后提交。

可以对树形结构数据进行选择。

## 基础示例

### 基础用法

基础树形数据选择用法。

<demo src="./__demos__/TreeSelectDemo.zh-CN.tsx"></demo>

### 复选多选

勾选父节点可关联选择可用子节点；`treeCheckedStrategy="child"` 输出叶子节点 ID，禁用项不可选。

<demo src="./__demos__/CheckboxSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 数据与选项

### 搜索大小写与匹配字段

默认只匹配 `label` 且不区分大小写。`searchFields={["value", "label"]}` 可同时匹配两个字段，字段通过 `fieldNames` 映射。自定义 `filterTreeNode` 优先，`disableFilter={true}` 跳过本地筛选。匹配祖先时保留父子树路径，可见节点和键盘候选使用同一规则。

`searchFields` 为只读 `('label' | 'value')[]`，默认 `['label']`；多字段为 OR 匹配，大小写默认不敏感。空数组对非空查询不匹配任何项。`value` 采用字符串比较，不做对象深层搜索；对象值或拼音等复杂规则仍用自定义回调。

<demo src="./__demos__/SearchMatching.zh-CN.tsx"></demo>

如需按 `value` 区分大小写搜索，显式设置 `searchFields={["value"]} caseSensitive`。

### 选择后保留搜索词是什么意思

输入 Al，再点 Alice：两种情况都已经选中 Alice。不开启 `retainInputValue` 时搜索输入清空为空字符串；开启后输入框仍保留 Al，方便接着选同样匹配 Al 的 Alan。它不控制选中项的展示名称，也不负责开启搜索；`filterable` 才是允许输入搜索词。

<demo src="./__demos__/RetainInputValue.zh-CN.tsx"></demo>

候选属性 `data` 支持数组或 `(query, { signal }) => 数组/Promise`。加载、取消、过期结果隔离由组件内部处理，失败触发 `onLoadError`。树形字段根数据与 `loadMore` 子节点懒加载相互独立。

## 生命周期与边界

### 透传配置边界与优先级

建议使用 `TreeSelectTriggerOptions`、`TreeSelectTreeOptions`。Trigger 的 `open` / `defaultOpen`、`disabled`、`popupContainer`、`closeOnClickReference`、`autoFitTransformOrigin` 由 TreeSelect 提供；这里 `popupContainer` 只使用顶层值，没有嵌套容器回退。树的 `data`、选择/勾选集合、选择模式、`fieldNames`、加载、搜索、`size`、`checkable` / `selectable` 归顶层管理。`treeProps` 普通配置覆盖默认展示配置，但随后会被顶层的托管字段覆盖。`showLine`、展开配置等未托管能力继续有效。选择状态请使用顶层 `value` 与 `onValueChange` 协议。

```ts
import type {
  TreeSelectTreeOptions,
  TreeSelectTriggerOptions,
} from "@cedar-design/ui-react";
```

<demo src="./__demos__/TreeSelectBoundary.zh-CN.tsx"></demo>

### 复制与编辑

`openTriggerTarget="icon"` 时，输入区可以编辑或复制，只有右侧选择按钮响应点击打开。关闭手输或搜索后，已有文本仍可复制。

继承来源 `dir`；左右键按阅读方向展开、进入子级、返回或折叠，上下键及 Home/End 保持逻辑顺序。搜索使用实际匹配活动项，业务值和多选数组不随 RTL 反转。弹层在自定义挂载容器内也保留来源方向。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>
