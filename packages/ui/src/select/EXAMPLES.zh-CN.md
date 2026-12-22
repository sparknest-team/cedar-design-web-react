多选时，`direct` 下拉只显示选项；已选内容、单项移除和清空由输入框承担。确认式编辑面板保留“已选／清空”，选择为草稿，确认后提交。

当用户需要从一组同类数据中选择一个或多个时，可以使用下拉选择器，点击后选择对应项，支持通过 `value` 与 `onValueChange` 受控管理选中值。

## 基础示例

### 基础用法

点击展开选项，选中后回填并收起；清除后可重新选择。本例只演示单选。

<demo src="./__demos__/BasicSelection.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

选择框继承来源 `dir`；独立使用时默认按阅读起点对齐，在 FormItem 内继续继承其对齐配置。显式 `left` / `right` 保持物理对齐；标签保持业务数组顺序，空搜索时 Backspace 删除最后一个可关闭值。下拉与选择面板携带来源方向，自定义 `popupContainer` 不覆盖该方向。

<demo src="./__demos__/AppearanceStates.zh-CN.tsx"></demo>

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Select / Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

## 选择模式与选项

### 多选选择器

通过设置 `multiple` 可以让选择器支持多选。此外通过 `maxTagCount` 可以设置最多显示的标签个数。

<demo src="./__demos__/MultipleSelection.zh-CN.tsx"></demo>

### 单选确认方式

仅弹出编辑模式生效。单选默认点选即提交并关闭，`needConfirm` 设为 `true` 时先编辑草稿、再点确认；多选默认保留确认。提交仍执行表单校验和 `beforeCommit`，拒绝时不关闭。

<demo src="./__demos__/SelectSingleConfirmation.zh-CN.tsx"></demo>

### 同名选项

标签展示允许同名，但每个选项的值必须唯一。删除第二个“设备”只移除 ID 2，不会误删 ID 1；搜索文字与已选值分别管理。

<demo src="./__demos__/SelectDistinctValues.zh-CN.tsx"></demo>

### 分组

使用 `Optgroup`（或 `Select.OptGroup`）子组件添加分组选项。

<demo src="./__demos__/SelectCityGroups.zh-CN.tsx"></demo>

### 分组间距

<demo src="./__demos__/SelectGroupSpacing.zh-CN.tsx"></demo>

### 管理已选项

确认式多选编辑面板顶部提供已选数量与清空入口：列表上方显示可删除标签，移除和清空先修改草稿，关闭取消会恢复原值，确认后才通过 `onValueChange` 提交；禁用项保留，异步确认期间禁用操作。面板的清空入口独立于字段清空图标。

### 子组件选项组合

<demo src="./__demos__/SelectChildOptions.zh-CN.tsx"></demo>

### 允许创建

通过设置 `creatable`，让选择器可以创建选项中不存在的条目。

<demo src="./__demos__/SelectCreateOption.zh-CN.tsx"></demo>

### 回退选项

使用 `fallbackOption` 自定义选项中不存在的值，默认会在输入框中展示不存在的选项值。适用于选项尚未加载完成或远程搜索选项变更的场景。

<demo src="./__demos__/SelectFallbackOption.zh-CN.tsx"></demo>

## 搜索与过滤

### 允许搜索

通过设置 `filterable`，可以让选择器支持对选项的搜索，配合 `filterOption` 可以自定义过滤规则。

<demo src="./__demos__/SelectFilterableCities.zh-CN.tsx"></demo>

### 搜索匹配规则

`caseSensitive` 默认 `false`，只控制内置本地匹配是否区分大小写；自定义过滤函数优先。远程结果可设置 `filterOption={false}`，不再执行本地筛选。同时匹配 `value` 和 `label` 可直接配置 `searchFields={['value', 'label']}`。

<demo src="./__demos__/SelectSearchMatching.zh-CN.tsx"></demo>

### 下拉菜单滚动

可以通过 `onDropdownScroll` 监听下拉菜单的滚动事件，或者通过 `onDropdownReachBottom` 监听下拉菜单滚动到底部的事件。

<demo src="./__demos__/SelectDropdownScroll.zh-CN.tsx"></demo>

### 虚拟列表

通过 `virtualListProps` 开启虚拟滚动列表。

<demo src="./__demos__/SelectVirtualScroll.zh-CN.tsx"></demo>

## 内容与下拉定制

### 已选 Tag 样式

多选时，已选项在选择框中以 Tag 展示。通过选项上的 `tagProps` 可以把属性透传给 Tag，用来改颜色、状态、变体等。需要截断长文本时传入 `nowrap: true`，并用 `style.maxWidth` 限制宽度。

<demo src="./__demos__/SelectTagOptions.zh-CN.tsx"></demo>

### 下拉菜单的页头

通过 `header` 属性自定义下拉菜单的页头。

<demo src="./__demos__/SelectMenuRegions.zh-CN.tsx"></demo>

### 下拉菜单的页脚

通过 `footer` 属性自定义下拉菜单的页脚。

<demo src="./__demos__/SelectMenuFooter.zh-CN.tsx"></demo>

### 自定义选择框展示内容

通过 `renderLabel` 可以自定义选择框已选项展示内容。

<demo src="./__demos__/SelectedSummary.zh-CN.tsx"></demo>

### 复杂插槽组合

选项分组使用 `{ isGroup: true, label, options }`。选项 `label` 是用于搜索的纯文本；自定义选项内容使用 `render` 或 `renderOption`，自定义反显使用 `formatLabel` 或 `renderLabel`。选项的 `disabled` 禁止选择和删除，`tagProps` 可定制已选标签。

<demo src="./__demos__/SelectPresentationSlots.zh-CN.tsx"></demo>

## 值模型与联动

### 候选高亮与表单数据流

初始表单值为 `undefined`。打开面板只激活候选行，不触发 `onValueChange` 或 `onChange`，表单仍为空。`direct` 模式点击选项或按 Enter 后提交；`click` 模式在面板内选择只是草稿，确认后才提交，取消不改变表单。

<demo src="./__demos__/SelectSelectionDataFlow.zh-CN.tsx"></demo>

### 联动选择框

展示联动选择框的实现方法。

<demo src="./__demos__/SelectLinkedFields.zh-CN.tsx"></demo>

### 自定义字段名

可以通过 `fieldNames` 属性自定义 `options` 数据中的 `value`、`label`、`disabled`、`tagProps` 与 `render` 字段名映射。

### 空值识别与清空输出

本例把空字符串保留为合法的“全部”选项，清空按钮返回 `null`。先观察“全部”已选，再点击清空；两种状态在模型输出中分别是空字符串和 `null`。下方另列多选清空返回 `[]`、单选用工厂明确返回 `undefined` 的情况，分别显示模型值。

<demo src="./__demos__/SelectEmptyValues.zh-CN.tsx"></demo>

### 交互状态对比

在同一实例上切换禁用与只读状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外。

<demo src="./__demos__/SelectFieldStates.zh-CN.tsx"></demo>

## 异步数据与搜索

### 加载中

切换加载状态，对比默认指示器与底部加载线。加载期间保留已选值，暂停选择与确认；关闭加载后恢复。

<demo src="./__demos__/LoadingIndicator.zh-CN.tsx"></demo>

### 远程搜索

使用 `onSearch` 回调进行远程搜索，并动态更新选项。

<demo src="./__demos__/SelectRemoteResults.zh-CN.tsx"></demo>

### 异步设备与 ID 回显

<demo src="./__demos__/SelectAsyncDevices.zh-CN.tsx"></demo>

### 共用异步数据源（进阶可选）

常规使用给 `options` 直接传入加载函数，组件内部负责异步状态。需要多个组件共享同一份结果或组合不同控件时，可在业务层管理共用数据源并透传数组与 `loading`。

<demo src="./__demos__/SelectSharedSource.zh-CN.tsx"></demo>

### 函数属性：初始化与搜索

<demo src="./__demos__/SelectRequestOptions.zh-CN.tsx"></demo>

## 配置与生命周期

### 透传配置边界与优先级

建议使用 `SelectTriggerOptions` 声明 `triggerProps`。`open` / `defaultOpen`、`disabled` 和展开更新归 Select 管理。`popupContainer` 顶层明确传入时优先（包括 `false`），否则回退 `triggerProps.popupContainer`。

```ts
import type { SelectTriggerOptions } from "@cedar-design/ui-react";
```

<demo src="./__demos__/SelectPlacementComparison.zh-CN.tsx"></demo>

### 交互调度生命周期

<demo src="./__demos__/SelectMenuLifecycle.zh-CN.tsx"></demo>

### 复制与编辑

`openTriggerTarget="icon"` 时，输入区可以编辑或复制，只有右侧选择按钮响应点击打开。关闭手输或搜索后，已有文本仍可复制。

<demo src="./__demos__/SelectOpenTarget.zh-CN.tsx"></demo>
