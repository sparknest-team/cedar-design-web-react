品牌定制需要同时协调容器背景、文字对比、控件边框、交互状态以及挂载到 `document.body` 的下拉弹层。Cedar 与 Maple 共享四层语义 Token 架构，并通过 `<ThemeProvider>` 将亮暗模式或品牌种子限定在任意子树边界内（不污染宿主 `<html>` 节点）。

## 1. 切换亮色与暗色主题预设

切换 `Themes.default.light` 与 `Themes.default.dark`，观察同一区域内的按钮、表面与文字对比变化：

<demo src="../src/themes/__demos__/ThemesDemo.zh-CN.tsx"></demo>

## 2. 检查弹层与各种输入状态在主题下的表现

打开下方选择器面板，核对搜索高亮、已选项、禁用与只读状态在当前主题下的描边和填充协调度：

<demo src="../src/select/__demos__/SelectFieldStates.zh-CN.tsx"></demo>

## 3. 同一页面内的局部主题变量覆盖

通过 `<ThemeProvider styleVars={{ ... }}>` 在局部区域覆盖公开 CSS 变量，对比作用域内外的组件以及 Portal 浮层的自动主题继承：

<demo src="../src/theme-provider/__demos__/ThemeVariables.zh-CN.tsx"></demo>

继续阅读：[主题定制](doc:themes) · [Design Token 与 CSS 变量](doc:guide/design-tokens) · [颜色工具类](doc:guide/style/color)

[返回特色与场景总览](doc:showcase) · [下一站：异步数据选择 →](doc:showcase/async-selection)
