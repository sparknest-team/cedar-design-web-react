双栏列管理内容组件：左侧搜索勾选候选列，右侧拖拽排序、冻结或移除已选列。

- 默认自带抽屉容器（受控 `open` / `onOpenChange`），确认后通过 `onConfirm` 回写组装后的 `columns`。
- 传入 `inline` 可只渲染内联双栏面板，便于放入 `CDialog` 等自定义弹窗或容器。
- 与 `CTable` **解耦**：`CTable` 提供受控 `columns`、`extraColumn`、`renderExtraHeader`、`renderActions`、`onColumnResize` 等扩展点；列管理 UI 与状态由外部组合。

## 基础示例

### 基础用法

组件默认自身渲染抽屉；弹窗场景可传入 `inline` 将内联面板放入 `CDialog`。

<demo src="./__demos__/ColumnManagerBasic.zh-CN.tsx"></demo>

## Table 组合与持久化

### 与 Table 组合：不分组

使用扁平数组形式的 `columnDefinitions`，覆盖必选列、左右冻结、拖拽调宽、自定义单元格渲染、列重命名与表头快捷操作。

<demo src="./__demos__/ColumnManagerDemo.zh-CN.tsx"></demo>

### 与 Table 组合：分组与持久化

配合 `useTableColumnManager` Hook 接入分组列与本地持久化：

- `extraColumn` + `renderExtraHeader`：末列表头冻结设置按钮
- `renderActions`：表头右侧操作区，渲染 `manager.HeaderAction`
- `columns` + `onColumnResize`：同步列配置与拖拽调宽结果

使用末列表头设置按钮或列标题菜单调整列，再保存并恢复布局。

<demo src="./__demos__/ColumnManagerGrouped.zh-CN.tsx"></demo>

### 按钮切换抽屉 / 弹窗

由外部选择容器类型：抽屉模式直接使用 `CTableColumnManager`，弹窗模式传入 `inline` 嵌入 `CDialog`。

<demo src="./__demos__/ColumnManagerContainers.zh-CN.tsx"></demo>

## 异步目录与搜索

### 异步目录与远程搜索

通过 `loadOptions` 异步加载候选列目录，配合 `remoteSearch` 驱动关键字远程检索。

<demo src="./__demos__/ColumnManagerRemote.zh-CN.tsx"></demo>
