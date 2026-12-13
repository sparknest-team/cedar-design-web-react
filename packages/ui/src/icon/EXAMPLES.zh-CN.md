## 基础示例

### 基础用法

图标默认继承文字大小和颜色。设置 `size={40}` 可固定为 40px。

<demo src="./__demos__/IconBasic.zh-CN.tsx"></demo>

## 外观与状态

### 图标尺寸与颜色

比较相同图标的尺寸和颜色，旋转/动画与点击行为另行展示。

<demo src="./__demos__/IconAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 旋转与持续旋转

`rotate` 设置静态角度，`spin` 开启持续旋转动画，两者可以组合使用。

<demo src="./__demos__/IconMotion.zh-CN.tsx"></demo>

### 全部图标

两端使用同一套规范名称。点击卡片复制独立按需导入示例。

<demo src="./__demos__/IconCatalogDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

在子元素内放入自定义 SVG，尺寸和颜色由 Icon 容器统一控制；关闭自定义图案后立即恢复当前注册图标。

<demo src="./__demos__/IconCustom.zh-CN.tsx"></demo>

### 接入 IconPark 自定义项目

以 SVG Symbol 为例，使用 Icon 包裹带有 `use` 的 SVG。这里将图案内联在示例中，复制后即可运行。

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
