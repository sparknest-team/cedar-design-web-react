## 主题颜色

在应用入口导入 `@cedar-design/ui-react/style`。给页面文字使用 `c-content-primary`，辅助说明使用 `c-content-secondary`。用 `c-surface-page` 和 `c-surface-raised` 区分相邻表面。

`c-border-default` 用于设置边框颜色。容器还需要有边框宽度和线型，颜色才会显示。示例用一条实线勾勒配送卡片。

工具类读取所在区域的颜色变量。用 `ThemeProvider` 在同一页面预览局部亮色和暗色效果。
