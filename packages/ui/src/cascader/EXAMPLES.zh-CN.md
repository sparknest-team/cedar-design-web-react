当选项数量较多且具有层级归属关系时，采用多级分类列表逐层定位并选择目标项，支持单选、多选与完整路径值模型（`value` / `onValueChange`）。

直接多选模式下，下拉面板只展示层级候选项，已选标签、单项移除和整体清空由输入框承担；确认式编辑面板保留已选数量汇总与清空入口，移除和清空先更新草稿，关闭取消会恢复原值，确认后才提交。关联多选切换父项时仅影响可选择的后代，已选中的禁用后代保持保留。

## 基础示例

### 基本使用

逐级选择地区，选择叶子节点后收起并回填完整路径，下方实时展示当前受控值。

<demo src="./__demos__/BasicRegion.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后同屏展示其全部可选值，其余配置与共享绑定值保持一致，便于比较不同变体、五档尺寸（`xs`、`sm`、`md`、`lg`、`xl`）和语义状态的组合效果。

<demo src="./__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换 `size` 与字段 `variant`，对比有值、可清空及单行多选标签下的 `Cascader`、`Select`、`Input` 与 `Button` 对齐表现。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与路径

### 多选模式

设置 `multiple` 开启多选模式，默认同时开启搜索过滤。

<demo src="./__demos__/MultipleRegions.zh-CN.tsx"></demo>

### 严格选择模式

设置 `checkStrictly` 开启严格选择模式，点击任意层级节点均可直接选择；多选模式下父子节点的勾选状态彼此独立。

<demo src="./__demos__/StrictRegions.zh-CN.tsx"></demo>

### 路径模式

设置 `pathMode` 使选中值以从根到目标节点的完整路径数组表示；子列展开方向与键盘左右导航自动跟随容器阅读方向。

<demo src="./__demos__/RegionPaths.zh-CN.tsx"></demo>

### 管理已选项

确认式多选编辑面板顶部提供已选数量汇总与清空操作，在列表上方显示可删除标签。移除单项和整体清空都会先修改面板草稿，关闭或取消会恢复原值，点击确认后才正式提交；已选中的禁用项保持保留，在 `beforeCommit` 异步确认期间暂停面板操作。面板顶部的清空入口独立于输入框右侧的清空图标。

### 允许清除

设置 `clearable` 允许一键清空输入框中可清除的已选项。

<demo src="./__demos__/ClearRegion.zh-CN.tsx"></demo>

## 搜索与展示

### 允许搜索

设置 `filterable` 让输入框支持关键词搜索层级路径。

<demo src="./__demos__/FilterRegions.zh-CN.tsx"></demo>

### 搜索匹配规则

`caseSensitive` 默认为 `false`，用于控制内置本地路径匹配是否区分大小写；还可通过 `searchFields`（默认 `['label']`，可配 `['value', 'label']`）指定匹配字段，自定义 `filterOption` 回调优先。

<demo src="./__demos__/CaseSensitiveSearch.zh-CN.tsx"></demo>

### 自定义输入框的展示值

传入 `formatLabel` 对已选路径在输入框中的展示内容进行自定义拼接。

<demo src="./__demos__/FormatRegionLabel.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态对比

在同一实例外部切换 `disabled` 与 `readOnly` 状态后再操作控件，比较可编辑性与交互反馈。

<demo src="./__demos__/InteractiveStates.zh-CN.tsx"></demo>

## 配置与组合

### 透传配置边界与优先级

建议使用 `CascaderTriggerOptions` 声明 `triggerProps` 以定制弹层定位与偏移；受控 `open` / `onOpenChange`、顶层 `popupContainer` 与禁用状态仍由 `Cascader` 统一管理。

```ts
import type { CascaderTriggerOptions } from "@cedar-design/ui-react/cascader";
```

<demo src="./__demos__/PopupPlacement.zh-CN.tsx"></demo>

### 复制与编辑

设置 `openTriggerTarget="icon"` 时，输入区可用于编辑搜索词或选中文本复制，仅右侧选择按钮响应点击展开面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## 异步加载与回显

### 加载中

开启 `loading` 时选择框与下拉面板显示加载状态。

<demo src="./__demos__/LoadingRegions.zh-CN.tsx"></demo>

### 子选项懒加载

通过 `loadMore(option, done)` 开启子节点按需懒加载：叶子节点需标注 `isLeaf: true`，调用 `done(children)` 完成子数据写入，调用 `done()` 结束等待并允许再次展开重试；替换数据源会使过期请求自动失效。

<demo src="./__demos__/load-more.zh-CN.tsx"></demo>

### 异步设备与 ID 回显

配合 `fieldNames` 映射业务字段，在异步树数据加载完成后将已提交的路径 ID 自动解析回显为节点名称。

<demo src="./__demos__/async-devices.zh-CN.tsx"></demo>
