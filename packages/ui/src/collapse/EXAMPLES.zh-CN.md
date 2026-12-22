可以折叠与展开的分段内容区域，通过受控 `value` / `onValueChange` 或非受控 `defaultValue` 管理展开面板列表。

## 基础示例

### 基础用法

用于将复杂内容分组收起或按需展开，默认允许同时展开多个面板。

<demo src="./__demos__/CollapseDemo.zh-CN.tsx"></demo>

## 外观与状态

### 禁用

通过 `disabled` 禁用指定面板项，阻止点击与键盘切换。

<demo src="./__demos__/Disabled.zh-CN.tsx"></demo>

## 布局与排列

### 嵌套面板

在折叠面板内部嵌套子级 `Collapse`，组织多层级的分组信息。

<demo src="./__demos__/Nested.zh-CN.tsx"></demo>

### 展开间距

开启 `offset` 控制已展开面板之间的垂直间距。

<demo src="./__demos__/Offset.zh-CN.tsx"></demo>

### 展开图标位置

通过 `expandIconPosition`（`left` 或 `right`，始终对应物理左右侧）设置展开图标位置，并可用 `showExpandIcon` 控制图标显隐；标题与正文内容自动继承最近的阅读方向。

<demo src="./__demos__/IconPosition.zh-CN.tsx"></demo>

## 内容与展示

### 手风琴模式

开启 `accordion` 后同一时间最多展开一个面板；展开值仍保持单元素或空数组格式。

<demo src="./__demos__/Accordion.zh-CN.tsx"></demo>

### 边框与分隔线

切换 `bordered` 与 `divider` 对比外边框和面板间分隔线在收起与展开状态下的边界表现。

<demo src="./__demos__/Borders.zh-CN.tsx"></demo>

### 额外节点

通过 `extra` 在标题按钮外侧渲染附加操作或状态信息，点击该区域不会触发面板展开或收起。

<demo src="./__demos__/Extra.zh-CN.tsx"></demo>

### 展开图标

通过自定义展开图标渲染函数按 `expanded`、`disabled`、`position` 状态定制箭头图形；父级配置会下发给未单独覆盖图标的子项。

<demo src="./__demos__/ExpandIcon.zh-CN.tsx"></demo>

### 隐藏时销毁

开启 `destroyOnHide` 后，收起面板并在过渡动画结束时将其内容从 DOM 中卸载。

<demo src="./__demos__/DestroyOnHide.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义样式

结合无边框配置与自定义样式类名或行内样式定制卡片化的面板外观。

<demo src="./__demos__/CustomStyle.zh-CN.tsx"></demo>

## 交互与控制

### 切换全部

通过实例引用调用 `toggleAll` 批量反转、全部展开或全部收起面板，并支持 `skipDisabled` 跳过禁用项（手风琴模式下不生效）。

<demo src="./__demos__/ToggleAll.zh-CN.tsx"></demo>
