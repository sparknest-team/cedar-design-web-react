## 列表行、间距和文本截断

导入 `@cedar-design/ui-react/style` 后，用 `c-fill-1` 设置行底色，用 `c-text-1` 和 `c-text-2` 区分标题和状态。行内间距使用 `--c-sys-space-4`。

窄容器内，把长标题放在可收缩的弹性子项中。设置 `min-width: 0`，并配合 `white-space: nowrap`、`overflow: hidden` 和 `text-overflow: ellipsis` 显示省略号。让右侧状态保持本来的宽度。
