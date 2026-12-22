当选项数量较多且具有层级归属关系时，采用多级分类列表逐层定位并选择目标项，支持单选、多选与完整路径值模型（`value` / `onValueChange`）。

直接多选模式下，下拉面板只展示层级候选项，已选标签、单项移除和整体清空由输入框承担；确认式编辑面板保留已选汇总与清空入口，选择先写入草稿，确认后才提交。关联多选切换父项时仅影响可选择的后代，已选中的禁用后代保持保留。

## 基础示例

### 基本使用

逐级展开并选择叶子节点后收起弹层、回填选中路径，下方实时展示当前受控值。

<demo src="./__demos__/BasicRegion.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后同屏展示其全部可选值，其余配置与共享绑定值保持一致，便于比较不同变体、五档尺寸和语义状态的组合效果。

<demo src="./__demos__/FieldAppearance.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换 `size` 与字段 `variant`，对比有值、可清空及单行多选标签下的 `Cascader`、`Select`、`Input` 与 `Button` 对齐表现。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与路径

### 多选模式

设置 `multiple` 开启多选模式，默认同时支持输入过滤。

<demo src="./__demos__/MultipleRegions.zh-CN.tsx"></demo>

### 严格选择模式

开启 `checkStrictly` 后允许直接选中任意层级节点；多选模式下父子节点的勾选状态彼此独立、不再联动汇总。

<demo src="./__demos__/StrictRegions.zh-CN.tsx"></demo>

### 路径模式

设置 `pathMode` 使选中值以从根到目标节点的完整路径数组表示；子列展开方向与键盘左右导航自动跟随容器阅读方向。

<demo src="./__demos__/RegionPaths.zh-CN.tsx"></demo>

### 管理已选项

确认式多选编辑面板顶部提供已选数量汇总与清空入口：列表上方展示可逐项移除的已选标签，移除与清空均先更新面板草稿，取消或关闭会恢复原值，点击确认后才通过 `onValueChange` 提交；已选中的禁用项在清空时保持保留，面板清空入口独立于字段右侧的清空图标。

### 允许清除

设置 `clearable` 后可在字段右侧一键清空当前可清除的已选项。

<demo src="./__demos__/ClearRegion.zh-CN.tsx"></demo>

## 搜索与展示

### 允许搜索

设置 `filterable` 让字段支持输入关键词检索匹配的层级路径。

<demo src="./__demos__/FilterRegions.zh-CN.tsx"></demo>

### 搜索匹配规则

`caseSensitive` 默认为 `false`，用于控制内置本地路径匹配是否区分大小写；还可通过 `searchFields` 指定按 `label`、`value` 或两者组合匹配，自定义 `filterOption` 回调优先。

<demo src="./__demos__/CaseSensitiveSearch.zh-CN.tsx"></demo>

### 自定义输入框的展示值

传入 `formatLabel` 自定义已选路径在输入框中的拼接展示格式。

<demo src="./__demos__/FormatRegionLabel.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态对比

在同一实例外部切换 `disabled`、`readOnly` 与 `status="danger"`，对比字段的可编辑性与交互反馈；错误状态外观本身不会自动执行校验。

<demo src="./__demos__/InteractiveStates.zh-CN.tsx"></demo>

## 配置与组合

### 透传配置边界与优先级

通过 `triggerProps` 定制弹层定位方向、偏移量等底层弹层参数；受控 `open` / `onOpenChange` 与禁用状态仍由 `Cascader` 顶层统一接管。

<demo src="./__demos__/PopupPlacement.zh-CN.tsx"></demo>

### 复制与编辑

设置 `openTriggerTarget="icon"` 时，输入区域可用于编辑搜索词或选中文本复制，仅点击右侧箭头按钮才展开下拉面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## 异步加载与回显

### 加载中

开启 `loading` 时字段与下拉面板展示加载态，同时保留已有值并暂停新选择、清空与标签移除。

<demo src="./__demos__/LoadingRegions.zh-CN.tsx"></demo>

### 子选项懒加载

通过 `loadMore(option, done)` 按需加载非叶子节点（未标记 `isLeaf: true`）的子级数据：调用 `done(children)` 完成加载，调用 `done()` 结束等待并允许再次展开重试；替换数据源会使过期请求自动失效。

<demo src="./__demos__/load-more.zh-CN.tsx"></demo>

### 异步设备与 ID 回显

配合 `fieldNames` 映射业务字段并在异步树数据返回后将已保存的路径 ID 自动解析回显为对应节点名称。

<demo src="./__demos__/async-devices.zh-CN.tsx"></demo>
