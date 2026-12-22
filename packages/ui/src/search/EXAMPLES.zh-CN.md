搜索组件，支持基础搜索、按钮搜索、字段搜索和受控的最近搜索记录。组件内部不持久化搜索历史；开发者可以根据 `onSearch` 回调返回的 `recentSearches` 自行缓存到本地、服务端或状态管理中，再通过 `recentSearches` 回传给组件。

先看关键词与提交，再看字段模型，最后接入受控历史和自定义渲染。组件不发业务请求，外部在 `onSearch` 回调中处理异步任务并控制 `loading`。

`emptyValue` 指定当前组件清空动作的输出；省略时采用该组件默认返回。它不改变 `emptyValues` 的识别规则，也不改变 `Form` 重置的初始值。

## 基础示例

### 基础用法

输入关键词后按 Enter 提交；本例只展示一个关键词和提交结果。字段模型与历史记录在后续独立案例中说明。

<demo src="./__demos__/KeywordSearch.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 数据与选项

### 搜索按钮

点击按钮提交与按 Enter 触发相同的 `onSearch` 回调。

<demo src="./__demos__/TicketSearchButton.zh-CN.tsx"></demo>

### 带下拉字段选择

配置 `fields` 后在输入框前渲染字段选择器，按所选字段提交查询。

<demo src="./__demos__/TicketSearchFields.zh-CN.tsx"></demo>

### 本地缓存搜索历史

将 `onSearch` 返回的 `recentSearches` 持久化后通过 `recentSearches` 回传，实现受控搜索历史。

<demo src="./__demos__/SavedTicketQueries.zh-CN.tsx"></demo>

## 自定义与插槽

### 历史展示与插槽

结合自定义渲染属性（如 `renderLabel`、`renderAction`、`renderButtonContent` 等）定制标签、按钮与历史展示形态。

<demo src="./__demos__/SwitchSearchPresentation.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于关键词输入与搜索提交。调整 `disabled`、`readOnly` 与 `readPretty` 状态，用相同数据观察变化。

<demo src="./__demos__/SearchInteractionStates.zh-CN.tsx"></demo>

### 加载中

通过 `loading` 展示等待状态并阻止重复提交搜索，期间关键词仍可编辑。

<demo src="./__demos__/SearchLoadingFeedback.zh-CN.tsx"></demo>

### 受控字段模型

通过 `value` / `onValueChange`、`modelField` / `onModelFieldChange` 与 `model` / `onModelChange` 受控同步多字段查询对象。

<demo src="./__demos__/ControlledSearchCriteria.zh-CN.tsx"></demo>

### 原生表单与搜索历史

活动关键词输入框独占配置的 `id` 与 `name`，参与原生 `<form>` 提交；非空 `recentSearches` 可打开历史列表，`loading` 由业务状态控制并阻止重复搜索。

<demo src="./__demos__/SearchNativeForm.zh-CN.tsx"></demo>
