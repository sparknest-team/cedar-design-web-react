## 导入样式后组合工具类

导入 `@cedar-design/ui-react/style` 以加载组件库的主题变量和语义工具类。例如，卡片表面用 `c-surface-raised`，主文字用 `c-content-primary`，说明文字用 `c-content-secondary`，阴影用 `c-elevation--2`。

布局、尺寸和响应式断点可用应用自己的 CSS 实现。示例用 CSS Grid 按可用宽度排布卡片，间距读取 `--c-sys-space-4`。如果项目使用 UnoCSS 或 Tailwind，可在项目配置中把同一个主题变量用于自定义间距，并继续导入组件库样式。
