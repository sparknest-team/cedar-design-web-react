## 基础示例

### 基础用法

<demo src="./__demos__/TreeSelectDemo.zh-CN.tsx"></demo>

### 复选多选

<demo src="./__demos__/CheckboxSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="__demos__/Appearance.zh-CN.tsx"></demo>

## 数据与选项

### 搜索大小写、匹配字段与保留搜索词

<demo src="./__demos__/SearchOptions.zh-CN.tsx"></demo>

## 生命周期与边界

### 透传配置边界与优先级

打开向上展开且显示连接线的候选树。展开状态、选择值和挂载容器由字段管理。

<demo src="./__demos__/TreeSelectBoundary.zh-CN.tsx"></demo>

### 复制与编辑

设为 `icon` 后可在输入框中选取和复制文字，点图标或使用键盘打开面板。

<demo src="./__demos__/OpenTriggerTarget.zh-CN.tsx"></demo>

## 更多示例

### 清除可移除的草稿节点

打开弹层并清空已选列表，禁选的保留站点仍会选中。确认后保存剩余站点。

<demo src="./__demos__/ProtectedDraftClear.zh-CN.tsx"></demo>

### 使用输入法搜索

<demo src="./__demos__/TerminalSearch.zh-CN.tsx"></demo>

### 清空受控值

释放受控值后字段清空。可在本地重新选择站点，或恢复父组件管理的值。

<demo src="./__demos__/TreeSelectOwnership.zh-CN.tsx"></demo>

### 加载子节点后搜索

展开沿海线路。首次请求会失败，再展开一次即可重试。搜索并选择 7 号码头。

<demo src="./__demos__/TreeSelectLoadedSearch.zh-CN.tsx"></demo>

### 自定义触发按钮

<demo src="./__demos__/TreeSelectTriggerDemo.zh-CN.tsx"></demo>

### 编辑并确认复选站点

在弹层中移除标签或勾选其他站点。确认后才更新已保存的列表。

<demo src="./__demos__/TreeSelectDraft.zh-CN.tsx"></demo>

### 虚拟列表的活动节点定位

打开下拉列表后手动滚动。用原顺序刷新会保留位置，关闭再打开或将已选项移到末尾会重新定位。

<demo src="./__demos__/TreeSelectVirtualPosition.zh-CN.tsx"></demo>

### 节点尾部的独立操作

展开候选后可在北区门店旁查看营业时间。点击节点标题才会选择取货点。

<demo src="./__demos__/RowActions.zh-CN.tsx"></demo>
