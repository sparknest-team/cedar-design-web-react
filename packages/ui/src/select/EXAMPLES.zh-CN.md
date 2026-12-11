## 基础示例

### 基础用法

选择一项，再清除已选值。

<demo src="./__demos__/BasicSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="./__demos__/AppearanceStates.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档尺寸和三种变体，清除并恢复选中值，比较单行标签与其他表单控件。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

### 图标触发字段的表单标签

<demo src="./__demos__/IconTriggerFieldLabel.zh-CN.tsx"></demo>

## 选择模式与选项

### 多选

比较两种多选的标签呈现。

<demo src="./__demos__/MultipleSelection.zh-CN.tsx"></demo>

### 分组与选项组合

从分组路线中选择配送站点。

<demo src="./__demos__/SelectDemo.zh-CN.tsx"></demo>

### 单选确认

分别选择 Beta，观察立即生效和确认后生效的区别。

<demo src="./__demos__/SelectSingleConfirmation.zh-CN.tsx"></demo>

### 同名选项与不同值

移除第二个“设备”标签，只会移除 ID 2，ID 1 仍然保留。

<demo src="./__demos__/SelectDistinctValues.zh-CN.tsx"></demo>

### 创建选项

在单选或多选框中输入新的城市名称，再从菜单中选中它。

<demo src="./__demos__/SelectCreateOption.zh-CN.tsx"></demo>

### 回退选项

在单选和多选框中用自定义标签展示当前列表以外的城市。

<demo src="./__demos__/SelectFallbackOption.zh-CN.tsx"></demo>

### 分组

<demo src="./__demos__/SelectCityGroups.zh-CN.tsx"></demo>

### 分组间距

展开菜单，比较标题间距及标题与选项文字的起始对齐。

<demo src="./__demos__/SelectGroupSpacing.zh-CN.tsx"></demo>

### 子组件选项组合

<demo src="./__demos__/SelectChildOptions.zh-CN.tsx"></demo>

## 搜索与过滤

### 允许搜索

<demo src="./__demos__/SelectFilterableCities.zh-CN.tsx"></demo>

### 查询保留

比较关闭选项后查询的保留行为。

<demo src="./__demos__/RetainedQuery.zh-CN.tsx"></demo>

### 输入法搜索

在直接编辑和弹层中输入“上海”，确认候选后再选提货点。

<demo src="./__demos__/PickupSearch.zh-CN.tsx"></demo>

### 搜索匹配规则

切换匹配字段和大小写规则，输入 Apple、apple 或 USER_A。

<demo src="./__demos__/SelectSearchMatching.zh-CN.tsx"></demo>

### 下拉菜单滚动

<demo src="./__demos__/SelectDropdownScroll.zh-CN.tsx"></demo>

### 虚拟列表

<demo src="./__demos__/SelectVirtualScroll.zh-CN.tsx"></demo>

## 内容与下拉定制

### 自定义已选内容

已选城市名称前显示加号图标。

<demo src="./__demos__/SelectedSummary.zh-CN.tsx"></demo>

### 已选标签样式

<demo src="./__demos__/SelectTagOptions.zh-CN.tsx"></demo>

### 下拉菜单的页头

<demo src="./__demos__/SelectMenuRegions.zh-CN.tsx"></demo>

### 下拉菜单的页脚

<demo src="./__demos__/SelectMenuFooter.zh-CN.tsx"></demo>

### 复杂插槽组合

<demo src="./__demos__/SelectPresentationSlots.zh-CN.tsx"></demo>

### 候选的外部操作

展开候选后，可在列表外查看北区门店的营业时间。操作该按钮后，仍可返回输入框，用方向键和 Enter 选择取货点。

<demo src="__demos__/ExternalOptionAction.zh-CN.tsx"></demo>

## 值模型与联动

### 候选高亮与表单数据流

<demo src="./__demos__/SelectSelectionDataFlow.zh-CN.tsx"></demo>

### 空值识别与清空输出

依次清空三个选择框，比较模型返回值。

<demo src="./__demos__/SelectEmptyValues.zh-CN.tsx"></demo>

### 联动选择

切换省份会清空已选城市，并更新可选城市。

<demo src="./__demos__/SelectLinkedFields.zh-CN.tsx"></demo>

### 交互状态切换

<demo src="./__demos__/SelectFieldStates.zh-CN.tsx"></demo>

### 交互状态对比

打开直排下拉后，将字段设为禁用或只读。恢复编辑后，菜单会等待用户再次打开。

<demo src="./__demos__/SelectInteractionGuard.zh-CN.tsx"></demo>

## 异步数据与搜索

### 加载状态

切换加载状态，比较默认指示器、底部加载线和多选操作。

<demo src="./__demos__/LoadingIndicator.zh-CN.tsx"></demo>

### 异步选项与重新加载

验证请求失败时的已选标签和刷新后的回显。

<demo src="./__demos__/SelectFocusAndRefresh.zh-CN.tsx"></demo>

### 远程搜索

<demo src="./__demos__/SelectRemoteResults.zh-CN.tsx"></demo>

### 远程搜索与取消

比较关闭列表时取消的查询和刷新时重新发送的查询。

<demo src="./__demos__/SelectSearchCancellation.zh-CN.tsx"></demo>

### 异步设备与编号回显

加载设备列表，观察已有的 ID 如何回显为设备名称。最多可选择三个设备。

<demo src="./__demos__/SelectAsyncDevices.zh-CN.tsx"></demo>

### 函数属性：初始化与搜索

<demo src="./__demos__/SelectRequestOptions.zh-CN.tsx"></demo>

### 替换异步候选来源

切换目录或提供空数组，再让旧请求返回，验证只有当前来源能提供选项。

<demo src="./__demos__/SelectAsyncReplacement.zh-CN.tsx"></demo>

### 共用异步数据源

<demo src="./__demos__/SelectSharedSource.zh-CN.tsx"></demo>

### 共享已加载的候选数据

父组件只加载一次目录，两处 Select 接收同一份选项数组和加载状态。

<demo src="./__demos__/SelectSharedDevices.zh-CN.tsx"></demo>

## 配置与生命周期

### 复制与编辑

<demo src="./__demos__/SelectOpenTarget.zh-CN.tsx"></demo>

### 自定义触发器

用应用自己的按钮打开选择列表。

<demo src="./__demos__/CustomTrigger.zh-CN.tsx"></demo>

### 配置弹层位置

<demo src="./__demos__/SelectPlacementComparison.zh-CN.tsx"></demo>

### 透传配置边界与优先级

通过外部按钮控制展开状态。嵌套配置让宽 272 px 的菜单在较窄的字段上方展开。切换复选框可比较两种挂载位置。

<demo src="./__demos__/SelectPassthrough.zh-CN.tsx"></demo>

### 停用与恢复选择器

<demo src="./__demos__/SelectMenuLifecycle.zh-CN.tsx"></demo>

### 重新打开时恢复高亮

打开列表后用方向键移动高亮。关闭或停用字段，再重新打开，确认列表回到已保存站点。

<demo src="./__demos__/SelectSchedulerLifecycle.zh-CN.tsx"></demo>

### 滚动位置与事件计数

用滚轮或拖动滑块滚动选项。若要在拖动中关闭，可先聚焦字段并按 Enter 打开，按住滑块拖动时再按 Esc。重新打开后查看滚动位置和计数。

<demo src="./__demos__/SelectScrollLifecycle.zh-CN.tsx"></demo>
