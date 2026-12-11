## 基础示例

### 纵向导航

使用 options 声明导航树，通过 value 与 onValueChange 管理当前选中项。

<demo src="./__demos__/NavMenuDemo.zh-CN.tsx"></demo>

### 横向导航

切换为 horizontal 模式，二级及更深层级在浮层中展开。

<demo src="./__demos__/HorizontalSubmenus.zh-CN.tsx"></demo>

## 外观与布局

### 尺寸

并排比较 xs、sm、md、lg 和 xl 五档菜单高度与文字尺寸。

<demo src="./__demos__/NavigationSizing.zh-CN.tsx"></demo>

## 层级与响应式

### 多级菜单与手风琴

展示深层选中项的祖先路径自动展开与同层 accordion 互斥展开行为。

<demo src="./__demos__/AccordionSubMenu.zh-CN.tsx"></demo>

### 折叠菜单

通过外部按钮控制 collapsed；折叠后保留图标，分支改由浮层展开。

<demo src="./__demos__/CollapsedProjectNavigation.zh-CN.tsx"></demo>

### 横向溢出收纳

缩窄容器观察末尾菜单自动收入“更多”，收纳后的选项仍支持选择和键盘导航。

<demo src="./__demos__/NavMenuOverflowDemo.zh-CN.tsx"></demo>

## 导航入口与业务面板

### 横向筛选栏

分类使用普通下拉，地区使用通栏选项，更多筛选使用 full 面板与自定义筛选内容。

<demo src="./__demos__/NavMenuItemDemo.zh-CN.tsx"></demo>

### 纵向工作台

页面入口负责互斥高亮，项目选择和右侧全高筛选面板独立管理。

<demo src="./__demos__/VerticalItems.zh-CN.tsx"></demo>

### 入口状态与视觉强调

比较业务 active、面板 open 与视觉覆盖 highlight；支持数字 0、空字符串、清空和未匹配值。

<demo src="./__demos__/EntryState.zh-CN.tsx"></demo>

### 统一激活的标题策略

为具名 Item 配置 activeItem 统一保持单选高亮，比较自动标题、固定标题与手动同步标题。

<demo src="./__demos__/ItemLabelShared.zh-CN.tsx"></demo>

### 独立激活的筛选入口

未具名 Item 各自维护标题和值并可同时高亮，同一时间仍只互斥展开一个面板。

<demo src="./__demos__/ItemLabelIndependent.zh-CN.tsx"></demo>

## 数据与状态控制

### 受控选择与展开

更新回调仅表达请求；切换是否接受更新，观察受控选中与展开状态的区别。

<demo src="./__demos__/ControlProjectNavigation.zh-CN.tsx"></demo>

### 受控入口与禁用

NavMenuItem 独立受控管理选中值与展开状态，并对比禁用入口表现。

<demo src="./__demos__/ControlledMenuItem.zh-CN.tsx"></demo>

### 面板状态与关闭

面板默认保留内部草稿，可通过 unmountOnClose 在关闭后卸载，并通过根实例 close 方法统一关闭。

<demo src="./__demos__/PanelContentLifetime.zh-CN.tsx"></demo>

### 业务字段映射

通过 fieldNames 将 id、name、items 和 unavailable 映射为菜单字段，并演示分组、分隔线、隐藏与整菜单禁用。

<demo src="./__demos__/MappedNavigation.zh-CN.tsx"></demo>

### 节点内容定制

通过 renderLabel、renderExtra 和选项 icon 定制节点展示，导航层级仍由 options 管理。

<demo src="./__demos__/CustomNodeContent.zh-CN.tsx"></demo>

## 更多示例

### 业务面板布局

切换 dropdown、full-width、full-height 与 full 四种面板布局并保留输入内容。

<demo src="./__demos__/PanelLayouts.zh-CN.tsx"></demo>

### 程序化滚动的生命周期

连续请求多个目标时只执行最新请求；在发起滚动的同一交互中禁用菜单可取消待执行滚动。

<demo src="./__demos__/NavMenuScrollLifecycle.zh-CN.tsx"></demo>
