# Popconfirm

用按钮打开确认框。选择保留或归档后，结果会显示在按钮旁。beforeConfirm 和 beforeCancel 可返回布尔值、Promise 或调用 done。异步校验期间两项操作都暂时禁用。

工具栏有多个按钮时，用 `renderReference` 渲染工具栏，将 `bindReference()` 返回的属性放到归档按钮上。预览按钮可独立使用。按 Escape 关闭确认框后，焦点回到归档按钮。

用 `type` 选择状态图标，可选 `info`（默认）、`success`、`warning` 和 `error`。`placement` 默认为 `top`，支持四个方向及各自的 `-start`、`-end` 对齐方式。空间不足时，浮层会自动调整位置。

[归档草稿](./__demos__/PopconfirmDemo.zh-CN.tsx)

[API 参考](API.zh-CN.md)
