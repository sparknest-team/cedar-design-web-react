用于结构化数据的收集展示、分析整理与交互处理，支持排序、筛选、行选择、树形展开、固定列、虚拟滚动与远程数据编排。

当前排序列的表头通过 `aria-sort` 标示升序或降序；自定义表头内的输入及按钮保留各自的键盘和点击操作。默认行选择控件使用行键生成可访问名称，全选控件使用本地化名称；显式选择列标题优先。

当设置 `height`、启用 `stickyHeader` 或 `virtualListProps` 导致表格拆分为多个原生表格时，数据表与汇总表会生成同表语义列头并通过 `headers` 关联单元格；数据表语义列头同步当前排序状态，汇总表不声明数据行排序状态。结构子组件（`CThead`、`CTbody`、`CTr`、`CTh`、`CTd`）及空状态、页脚、汇总单元格等自定义渲染节点均支持动态增删和更新。

## 基础示例

### 基础用法

传入 `columns` 和 `data` 即可展示表格；默认铺满容器，列宽超出时自动横向滚动。

<demo src="./__demos__/BasicOrders.zh-CN.tsx"></demo>

### 空数据

数据为空时显示缺省提示；可通过 `empty` 属性提供业务引导。

<demo src="./__demos__/EmptyOrders.zh-CN.tsx"></demo>

## 列宽、布局与固定列

### 列宽配置场景

通过外层容器 `style={{ width }}` 与 `columns` 中的 `width` / `minWidth` 配合分配列宽，无需设置 `scroll.x` 或 `scroll.y`。切换 `100%`、`480px`、`360px` 可观察重算与横向滚动。

| 配置 | 分配规则（默认 `tableLayout="fixed"`、`fit={true}`） |
| --- | --- |
| 不设置列宽 | 以每列 `80px` 为基础，按比例分配剩余空间 |
| `minWidth` | 指定弹性列的基础宽度；空间不足时保留基础宽度并横向滚动 |
| `width` + 弹性列 | 显式 `width` 保持不变，剩余空间给弹性列，按各自 `minWidth` 比例分配 |
| 全部指定 `width` | 超出容器时保留列宽；不足容器时按比例放大普通数据列以铺满 |
| `fit={false}` | 仍至少铺满容器；剩余空间由所有普通数据列按基础宽度比例分摊 |
| 选择列 / 扩展列 | 选择列按操作列宽度保留；扩展列不参与普通数据列的比例放大 |

<demo src="./__demos__/AdaptiveColumns.zh-CN.tsx"></demo>

### 固定列

在 `columns` 中指定 `fixed: 'left'` 或 `fixed: 'right'`，可将列固定到左侧或右侧。固定列建议显式设置 `width`。

<demo src="./__demos__/FrozenOrderColumns.zh-CN.tsx"></demo>

### 分组表头与固定列

分组表头使用固定列时，优先在叶子数据列上指定固定方向；当分组下所有数据列固定在同一侧时，也可将分组列设为固定列。

<demo src="./__demos__/GroupedFrozenOrders.zh-CN.tsx"></demo>

### 布局、自适应与拖拽调宽

在同一张表中切换 `tableLayout`、`fit`、分组表头、`columnResizable` 和窄容器，比较相同列配置下的布局行为。

<demo src="./__demos__/ResizableOrderColumns.zh-CN.tsx"></demo>

### 自动滚动与高度设置

- 横向：组件比较计算后的列宽总和与可用容器宽度，自动决定是否需要横向滚动；调整容器或列配置会重新计算。
- 纵向：设置 `height` 固定表体高度，或设置 `maxHeight` 让内容少时自动收缩、超出后纵向滚动。不限制高度时，由页面或外层容器负责纵向滚动。
- 粘性：`stickyHeader` / `stickyPagination` 控制相对页面或外层滚动容器的定位。存在横向溢出且启用了粘性分页时，悬浮表格或焦点位于表格内即可显示底部同步滚动条。

下方“滚动与粘性定位”章节专门展示高度、表头和分页的组合。

## 表头与列结构

### 分组表头

在 `columns` 内设置 `children` 即可配置多级分组表头。

<demo src="./__demos__/GroupedOrderHeaders.zh-CN.tsx"></demo>

### 文本省略和提示

开启 `ellipsis` 可单行截断长文本，同时开启 `tooltip` 会在文本截断时提供完整提示。

<demo src="./__demos__/OrderTrackingTooltip.zh-CN.tsx"></demo>

### 单元格合并

通过 `spanMethod` 进行单元格合并；开启 `spanAll` 可将操作列一并计入合并列索引。

<demo src="./__demos__/MergeDeliveryZones.zh-CN.tsx"></demo>

### 总结行

设置 `summary` 开启表尾总结行，可通过 `summaryText` 指定首列文字，或传入函数与 `renderSummaryCell` 自定义多行汇总展示。

<demo src="./__demos__/TableSummary.zh-CN.tsx"></demo>

## 滚动与粘性定位

### 纵向滚动（height）

通过 `height` 开启固定高度：表头固定，表体纵向滚动。

<demo src="./__demos__/OrderScroll.zh-CN.tsx"></demo>

### 流体高度（max-height）

设置 `maxHeight` 后内容少时自动收缩，超出上限后表体纵向滚动，并强制使用 `tableLayout="fixed"`。

<demo src="./__demos__/FluidOrderHeight.zh-CN.tsx"></demo>

### 固定列 + 固定表头

同时设置 `height` 与左右 `fixed` 固定列，纵向与横向滚动时表头和固定列均保持可见。

<demo src="./__demos__/FrozenOrders.zh-CN.tsx"></demo>

### 表头吸顶（页面滚动）

`stickyHeader` 相对于页面或外层滚动容器进行 CSS 吸顶定位；传入数字可指定距顶部像素偏移。

<demo src="./__demos__/StickyOrderHeader.zh-CN.tsx"></demo>

### 分页吸底（页面滚动）

`stickyPagination` 相对于页面或外层滚动容器吸底，浏览长列表时分页栏常驻视口底部；传入数字可指定距底部像素偏移。

<demo src="./__demos__/StickyOrderPager.zh-CN.tsx"></demo>

### 粘性表头、分页与横向滚动条

`stickyHeader` 与 `stickyPagination` 配合外层滚动容器使用；数值 `0` 表示启用且偏移为 `0`，与 `height` / `maxHeight` 限制表体内部滚动是两种不同场景。祖先容器应保留实际滚动布局，避免额外套 `overflow: hidden` 阻断粘性定位。

内置分页吸底时，同步横向滚动条位于分页上方并一同吸底，表体与该滚动条双向同步；没有横向溢出时不显示该滚动条。需要完全由业务接管分页和当前页切片时可传 `pagination={false}`。

<demo src="./__demos__/StickyOrderLayout.zh-CN.tsx"></demo>

### 只替换分页内容，保留 Table 的吸底布局

`renderPagination` 渲染回调接收 `{ page, pageSize, total, onChange, onPageSizeChange }`。返回业务分页组件即可替换内置 `CPagination`，而 `CTable` 继续负责数据分页切片以及同步横向滚动条与分页栏的上下吸底布局。业务分页组件应保持在页脚正常文档流内，不要自行设置 `position: fixed`；传入 `pagination={false}` 则完全退出内置分页协议。

```tsx
<CTable
  data={rows}
  columns={columns}
  stickyHeader
  stickyPagination
  pagination={{ pageSize: 20 }}
  renderPagination={(pager) => (
    <BusinessPagination
      page={pager.page}
      pageSize={pager.pageSize}
      total={pager.total}
      onChange={pager.onChange}
    />
  )}
/>
```

横向操作条的最小高度由 `--c-table-sticky-scrollbar-height` 控制（默认 `16px`），实际高度同时保留浏览器原生滚动条所需空间。

### 分页挂载到外部容器

`pagination.container` 接收 CSS 选择器或 `HTMLElement`，省略时分页仍在表格内部。该选项只改变 Portal 挂载位置，页码、数据切片、回调和粘性底部同步横向滚动条仍由同一个 `CTable` 统一管理，无需额外维护另一套分页状态。共享同一滚动容器时，可将外部宿主设为 `display: contents`，使粘性分页与横向滚动条共享滚动上下文。`pagination={false}` 仍表示完全关闭内置分页及数据切片。

```tsx
<>
  <CTable
    data={rows}
    columns={columns}
    stickyHeader={0}
    stickyPagination={0}
    pagination={{ pageSize: 10, total: 500, container: "#table-pagination" }}
  />
  <div id="table-pagination" style={{ display: "contents" }} />
</>
```

## 选择与数据交互

### 行选择器

通过 `rowSelection` 开启多选行选择器，配合 `selectedKeys` 与 `onSelectedKeysChange` 受控管理跨页或当页选择。

<demo src="./__demos__/CrossPageOrders.zh-CN.tsx"></demo>

### 行选择器(单选框)

通过设置 `rowSelection={{ type: 'radio' }}` 开启单选模式。

<demo src="./__demos__/SelectOneOrder.zh-CN.tsx"></demo>

### 展开行

通过设置 `expandable`（或 `renderExpandRow`）以及行数据的 `expand` 字段开启可展开详情行。

<demo src="./__demos__/ExpandOrderDetails.zh-CN.tsx"></demo>

### 树形数据展示

当 `data` 记录中包含 `children` 字段时自动展示为树形表格，可通过 `rowSelection.checkStrictly` 控制父子节点选择联动。

<demo src="./__demos__/DeliveryTree.zh-CN.tsx"></demo>

### 排序和筛选

通过 `columns` 中的 `sortable` 和 `filterable` 配置排序与筛选；开启 `filterIconAlignLeft` 可使筛选按钮靠左对齐。

<demo src="./__demos__/FilterAndSortOrders.zh-CN.tsx"></demo>

### 可拖拽表格

（实验性）通过 `draggable={{}}` 开启整行拖拽排序，并在 `onChange` 中接收重排后的数据。

<demo src="./__demos__/DragOrderRow.zh-CN.tsx"></demo>

### 拖拽锚点

（实验性）通过 `draggable={{ type: 'handle', width: 40 }}` 开启拖拽手柄列排序。

<demo src="./__demos__/DragOrderHandle.zh-CN.tsx"></demo>

### 可编辑表格

在列 `render` 中渲染受控输入与下拉选择控件并更新行状态，实现联动可编辑表格。

<demo src="./__demos__/EditOrderDestinations.zh-CN.tsx"></demo>

## 列管理与渲染定制

### 自定义表头 / 列管理

`CTable` 不内置列管理，可通过扩展点与外部 `CTableColumnManager` 组合：

- `extraColumn`：末尾扩展列（如设置图标），内容通过 `renderExtraHeader` / `renderExtraCell` 渲染；默认宽度 **28px**，可通过 `extraColumn={{ width }}` 覆盖。
- `renderActions`：表头右侧操作区，菜单内容由外部控制。
- 受控 `columns` + `onColumnResize`：外部更新列配置并同步列宽变更。

基础组合：

<demo src="./__demos__/ManageOrderColumns.zh-CN.tsx"></demo>

自定义入口与本地记忆：配合 `useTableColumnManager` 管理列配置并将列状态持久化到本地存储，支持一键重置默认列。

<demo src="./__demos__/SaveOrderColumns.zh-CN.tsx"></demo>

### 自定义筛选菜单

通过 `filterable.renderContent` 和 `filterable.icon` 自定义筛选浮层内容与触发图标。

<demo src="./__demos__/OrderAmountFilter.zh-CN.tsx"></demo>

### 自定义渲染

除在 `columns` 中使用 `render` 外，也可通过 `<CTable.Column>` 子组件声明分组列与自定义单元格渲染。

<demo src="./__demos__/DeclaredOrderColumns.zh-CN.tsx"></demo>

### 自定义表格元素

通过 `renderRow`、`cellEvents` 等渲染与属性扩展点定制表格行与单元格元素，同时保留内部表头关联与交互事件。

<demo src="./__demos__/CustomTableElements.zh-CN.tsx"></demo>

## 异步与大数据

### 子树懒加载

通过 `loadMore` 开启树形子节点异步懒加载；无子树的叶子节点标注 `isLeaf: true`，加载完成后调用 `done(children)` 回填子树。

<demo src="./__demos__/LoadDeliveryBranches.zh-CN.tsx"></demo>

### 异步目录

在外部抽屉中配合 `CTableColumnManager` 的 `loadOptions` 异步加载可选列目录。

<demo src="./__demos__/SearchOrderColumns.zh-CN.tsx"></demo>

### 虚拟列表

设置 `virtualListProps` 开启虚拟滚动列表，高效渲染海量数据行并支持固定列与行选择。

<demo src="./__demos__/VirtualInventoryDemo.zh-CN.tsx"></demo>

## 业务组合

### 关联业务行与列类型

使用 `defineTableConfig<User>` 将数据、嵌套 `dataIndex` 字段路径、渲染、排序和筛选回调统一关联到业务行类型。

<demo src="./__demos__/TypedShipmentConfig.zh-CN.tsx"></demo>

### 任务筛选与数据联动

查询任务或部门、按状态筛选、完成任务；顶部统计指标与表格列表同步更新，支持空结果提示与一键恢复。

<demo src="./__demos__/ShipmentWorkbench.zh-CN.tsx"></demo>

### 表格属性

动态切换边框、悬停高亮、斑马纹、行选择、全选、加载态、表头显隐及空数据状态，直观查看组合效果。

<demo src="./__demos__/ToggleTableAttributes.zh-CN.tsx"></demo>

### 轻量入口与功能组合

将轻量 `CTableCore`、带当前页汇总的分页 `CTable` 与虚拟列表独立组合；切换列宽布局、页码、阅读方向或数据源时，各表格保持各自状态与视口。

<demo src="./__demos__/ComposeOrderTables.zh-CN.tsx"></demo>

## 加载与等待

### 手动加载与原生插槽

布尔值或对象 `loading` 同时适用于数据模式与结构子组件（`CThead` / `CTbody` / `CTr` / `CTh` / `CTd`）模式；切换加载状态时保留已挂载行与编辑草稿。

<demo src="./__demos__/LoadingOrders.zh-CN.tsx"></demo>
