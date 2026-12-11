## 基础示例

### 基础用法

名称只查找当前 IconProvider 显式注册的组件。

<demo src="./__demos__/IconBasic.zh-CN.tsx"></demo>

## 外观与状态

### 图标尺寸与颜色

<demo src="./__demos__/IconAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 旋转与持续旋转

独立 SVG 图标从图标包导入动效样式，持续旋转会遵循系统的减少动态效果设置。

<demo src="./__demos__/IconMotion.zh-CN.tsx"></demo>

### 全部图标

<demo src="./__demos__/IconCatalogDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

关闭自定义图案后立即显示当前的注册图标。

<demo src="./__demos__/IconCustom.zh-CN.tsx"></demo>

### 接入 IconPark 自定义项目

以 SVG Symbol 为例，使用 Icon 包裹带有 use 的 SVG。这里将图案内联在示例中，复制后即可运行。

<demo src="./__demos__/IconSymbols.zh-CN.tsx"></demo>

## 交互与控制

### 点击事件

<demo src="./__demos__/IconButtonDemo.zh-CN.tsx"></demo>

### 动态名称

<demo src="./__demos__/IconDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### 名称切换与生命周期

此示例使用 React 19.2 Activity。隐藏时可改变注册名称，恢复后显示最新图标。未注册名称显示为空。

<demo src="./__demos__/IconLifecycle.zh-CN.tsx"></demo>

## 更多示例

### DOM 点击范围

分别点击两个按钮并比较计数。

<demo src="./__demos__/IconClickBoundary.zh-CN.tsx"></demo>
