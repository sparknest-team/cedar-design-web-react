中后台数据工作台通常由多维筛选条件、结果表格、自定义列管理与批量文件导入共同组成。Cedar 将 `FilterForm`、`Table`、`TableColumnManager` 与 `Upload` 解耦为可按单向数据流自由组合的标准积木。

## 1. 同一份业务数据驱动筛选、行状态流转与统计汇总

在下方工作台中执行条件筛选、更新单行状态或体验无匹配空结果恢复，观察顶部统计指标与表格列表实时同步：

<demo src="../src/table/__demos__/ShipmentWorkbench.zh-CN.tsx"></demo>

## 2. 独立可持久化的表格列管理

打开列管理面板，调整列分组显隐、拖拽排序或左右冻结列；点击取消可无损放弃草稿，确认后通过结构化状态更新表格（业务可自由持久化到 `localStorage` 或服务端）：

<demo src="../src/table-column-manager/__demos__/ColumnManagerGrouped.zh-CN.tsx"></demo>

## 3. 批量目录采集与剪贴板图片直传

支持整目录文件递归读取以及粘贴板截图采集（仅在浏览器本地读取文件对象，不强制依赖远端上传地址）：

<demo src="../src/upload/__demos__/Directory.zh-CN.tsx"></demo>

<demo src="../src/upload/__demos__/ClipboardImages.zh-CN.tsx"></demo>

继续阅读：[FilterForm 筛选表单](doc:components/filter-form) · [Table 表格](doc:components/table) · [TableColumnManager 表格列管理](doc:components/table-column-manager) · [Upload 上传](doc:components/upload)

[返回特色与场景总览](doc:showcase) · [下一站：资源排期 →](doc:showcase/scheduling)
