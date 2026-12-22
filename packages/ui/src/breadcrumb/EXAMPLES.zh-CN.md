面包屑是辅助导航模式，用于识别页面在层次结构内的位置，并根据需要向上返回。

当前位置（最后一级）默认使用主文字色，不额外加粗，并标记 `aria-current="page"`。纯文本无点击反馈；配置 `href` 的链接、传入 `onClick` 的操作和下拉入口显示品牌色、手型及悬停 / 按下反馈，键盘聚焦时显示焦点轮廓。`onClick` 操作支持 Enter 和空格。最后一级通常保持纯文本；显式提供链接或操作时仍可交互。

触屏设备上，可点击项的触摸区域至少为 44 × 44px；按下显示底色和下划线，松手后恢复，不保留鼠标悬停效果。默认省略图标仅用于提示；如需查看隐藏路径，可通过 `moreIcon` 提供可聚焦的按钮并组合 Tooltip。默认导航区域和省略提示的无障碍名称随当前语言变化；可通过根组件的 `aria-label` 自定义导航区域名称。

## 基础示例

### 基本用法

使用 `CBreadcrumb` 与 `CBreadcrumb.Item` 手动编排层级，当前页自动标记 `aria-current="page"`。

<demo src="./__demos__/BreadcrumbBasic.zh-CN.tsx"></demo>

## 内容与展示

### 参数化配置

通过 `routes` 传递面包屑数据；组件默认仅为前面的层级渲染链接，最后一级保持纯文本，也可通过 `itemRender` 自定义渲染与目标链接。

<demo src="./__demos__/BreadcrumbRoutes.zh-CN.tsx"></demo>

### 带有下拉菜单

通过 `routes` 中的 `children`，或子项上的 `droplist`、`dropdownContent` 指定下拉菜单；选中内置下拉子项时触发 `onSelect(route, event)`。

<demo src="./__demos__/BreadcrumbDemo.zh-CN.tsx"></demo>

### 显示省略

通过 `maxCount` 指定最多展示的正常面包屑项数量，超出部分折叠为省略标记，并可通过 `moreIcon` 自定义可聚焦的隐藏路径提示。

<demo src="./__demos__/BreadcrumbMaxCount.zh-CN.tsx"></demo>

### 链接与点击

对比纯文本、`href` 链接和 `onClick` 操作。点击后下方显示选择结果；最后一级默认保持纯文本，省略项不会触发 `onClick`。

<demo src="./__demos__/BreadcrumbLinks.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义分隔符

通过根组件或子项的 `separator` 属性（支持文本、数字或 React 节点）自定义分隔符，子项设置优先于父级。

<demo src="./__demos__/BreadcrumbSeparator.zh-CN.tsx"></demo>

### 自定义图标

在条目内容中使用自定义图标表示首页或前置标识。`routes` 中含 `children` 的项目保留父路径链接，并提供独立的下拉按钮。

<demo src="./__demos__/BreadcrumbIcon.zh-CN.tsx"></demo>
