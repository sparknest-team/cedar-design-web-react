成组展示带标签的只读字段，一般用于详情页的信息展示。

## 基础示例

### 基础用法

简单地成组展示多个只读字段，支持通过 `data` 或声明式 `CDescriptionsItem` 配置响应式列数。

<demo src="./__demos__/DescriptionsDemo.zh-CN.tsx"></demo>

## 布局与排列

### 标签文本对齐

标签和值按阅读顺序排列，可通过 `align` 设置整体或标签单独右对齐，也可配合行内垂直排列。

<demo src="./__demos__/DescriptionsAlignment.zh-CN.tsx"></demo>

### 布局模式

提供水平排列、行内水平排列、垂直排列、行内垂直和行内自适应五种布局模式，并支持切换尺寸。

<demo src="./__demos__/DescriptionsLayouts.zh-CN.tsx"></demo>

## 内容与展示

### 常用案例

单列描述列表样式，支持按尺寸调整间距密度。

<demo src="./__demos__/DescriptionsSingle.zh-CN.tsx"></demo>

### 带边框样式

开启 `bordered` 展示带边框和标签背景色的描述列表。

<demo src="./__demos__/DescriptionsBorder.zh-CN.tsx"></demo>
