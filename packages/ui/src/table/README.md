# 虚拟滚动表格

[React API 参考](./API.zh-CN.md)

使用 `renderSummaryCell` 自定义合计行的内容。回调接收合计记录、所在列和合计行索引。[本页合计示例](./__demos__/CustomCell.zh-CN.tsx)。

使用 `renderHead` 自定义可见的 `<thead>`。展开传入的属性可保留生成的表头行和吸顶行为，返回 `null` 可使用默认表头。

使用 `renderHeaderCellElement` 自定义原生列表头。展开传入的 `props` 可保留生成的 ID、合并范围、排序及列宽调整控件。返回 `null` 可用默认表头。分离表格通过 `surface` 区分可见表头、数据表头和合计表头。隐藏表头沿用渲染函数显式设置的可访问名称或标签引用，控件只出现在可见表头。[自定义表头示例](./__demos__/CustomHeader.zh-CN.tsx)。

使用 `renderCellElement` 自定义数据或合计单元格的原生 `<td>`。展开传入的 `props` 可保留内容、合并范围、事件与表头关联。显式指定 `headers` 时，请引用同一张表中的表头 ID。[自定义单元格示例](./__demos__/CustomCell.zh-CN.tsx)。

使用 `renderRow` 的 `record`、`rowIndex` 和 `props` 自定义数据行、子行与合计行。将传入的属性展开到原生 `<tr>` 上，以保留单元格与表格事件。设置后，虚拟表格省略自动生成的行位置。[自定义行示例](./__demos__/CustomRow.zh-CN.tsx)。

使用 `renderBody` 可自定义普通和虚拟表格生成的 `<tbody>`。将参数展开到原生 `<tbody>` 上，保留子行、测量和斑马纹所需的属性。虚拟表格会为每个已挂载的行组调用渲染函数。使用自定义表体时，组件省略自动生成的虚拟行数与行索引，单元格仍关联同一表格中的表头。[自定义表体示例](./__demos__/CustomBody.zh-CN.tsx)。

虚拟滚动仅挂载当前窗口及与它相交的完整跨行合并区域。重叠的合并区域使用同一个原生行组。

滚动查看 200 个货位，点击库存表头可以排序。

拖动货位列表头边缘可调整列宽。聚焦分隔线后，左右方向键每次调整 10px，按住 Shift 调整 50px，Home 将列宽设为 40px。

```tsx
import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { type TableColumnData } from "@cedar-design/ui-react/table";

const bins = Array.from({ length: 200 }, (_, index) => ({
  key: String(index + 1),
  bin: `货位 ${index + 1}`,
  stock: 200 - index,
  expand: `盘点记录 ${index + 1}`,
}));
const columns: TableColumnData[] = [
  { dataIndex: "bin", title: "货位" },
  { dataIndex: "stock", title: "库存", sortable: { sortDirections: ["ascend", "descend"] } },
];

export default function WarehouseInventory() {
  const [shortList, setShortList] = useState(false);
  const [externalPager, setExternalPager] = useState(false);
  const [pagerHost, setPagerHost] = useState<HTMLDivElement | null>(null);
  const [stickyPager, setStickyPager] = useState(false);
  const [customScrollbar, setCustomScrollbar] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="仓库库存">
        <label>
          <input type="checkbox" checked={shortList} onChange={(event) => setShortList(event.target.checked)} />
          仅显示前两个货位
        </label>
        <label>
          <input type="checkbox" checked={customScrollbar} onChange={event => setCustomScrollbar(event.target.checked)}/>
          使用自定义滚动条
        </label>
        <label>
          <input type="checkbox" checked={stickyPager} onChange={event => setStickyPager(event.target.checked)}/>
          固定分页栏
        </label>
        {stickyPager && <label>
          <input type="checkbox" checked={externalPager} onChange={event => setExternalPager(event.target.checked)}/>
          移动分页栏到表格外
        </label>}
        <CTable paginationLeft={<label>盘点备注 <input /></label>}
          scrollbar={customScrollbar && { type: "track" }} columnResizable maxHeight={240} data={shortList ? bins.slice(0, 2) : bins} columns={columns} stickyPagination={stickyPager} pagination={stickyPager && {pageSize: 20, container: externalPager ? pagerHost ?? undefined : undefined}} expandable={{}} stickyHeader={12}
          virtualListProps={{ estimatedSize: 36, buffer: 2 }} />
        <div ref={setPagerHost} />
      </section>
    </CConfigProvider>
  );
}
```

从 `@cedar-design/ui-react/table` 导入 `tableProps` 可读取默认值。使用 `Table.setPropsDefaults` 可设置表格默认配置，单个实例传入的属性优先。

`components.operations` 接收启用的拖动手柄列、展开列和选择列（`dragHandle`、`expand`、`selection`）。返回数组决定显示的操作列及其顺序。自定义列的 `render` 接收原始行数据。

需要调用表格实例方法时，将 ref 传给 `Table`。`Table.Column` 用来声明列，其 React 引用目标类型 `TableColumnInstance` 为 `never`。
