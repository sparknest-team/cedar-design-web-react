import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  { title: "Name", dataIndex: "name", width: 200 },
  { title: "City", dataIndex: "city", width: 200 },
  { title: "Email", dataIndex: "email", width: 360 },
  { title: "Description", dataIndex: "description", width: 480 },
];
const data = Array.from({ length: 160 }, (_, index) => ({
  key: String(index + 1),
  name: `User ${index + 1}`,
  city: "Shanghai",
  email: `user${index + 1}@example.com`,
  description: `Rightmost field ${index + 1}`,
}));
export default function StickyOrderLayout() {
  const [page, setPage] = useState(1);
  const [pageScroll, setPageScroll] = useState(false);
  const [custom, setCustom] = useState(false);
  const [external, setExternal] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <CSpace direction="column">
      <CSpace>
        <CCheckbox
          checked={pageScroll}
          onValueChange={(v) => setPageScroll(v === true)}
        >
          整页滚动
        </CCheckbox>
        <CCheckbox
          checked={custom}
          onValueChange={(v) => setCustom(v === true)}
        >
          自定义分页
        </CCheckbox>
        <CCheckbox
          checked={external}
          onValueChange={(v) => setExternal(v === true)}
        >
          将底部区域移到 Table 外部
        </CCheckbox>
      </CSpace>
      <p>
        滚动发生在外层容器；Table 不设置 height 或
        max-height。切换整页滚动，验证相同的表头和底部区域。
      </p>
      <p role="status">当前页: {page}</p>
      <div
        style={{
          maxHeight: pageScroll ? "none" : 420,
          overflow: pageScroll ? "visible" : "auto",
          isolation: "isolate",
        }}
      >
        <CTable
          data={data}
          columns={columns}
          stickyHeader={0}
          stickyPagination={0}
          pagination={{
            modelValue: page,
            pageSize: 40,
            container: external ? (host ?? undefined) : undefined,
          }}
          onPageChange={setPage}
          renderPagination={
            custom
              ? ({ page: current, pageSize, total, onChange }) => (
                  <CSpace>
                    <CButton
                      disabled={current <= 1}
                      onClick={() => onChange(current - 1)}
                    >
                      上一页
                    </CButton>
                    <span>
                      {current} / {Math.max(1, Math.ceil(total / pageSize))}
                    </span>
                    <CButton
                      disabled={current * pageSize >= total}
                      onClick={() => onChange(current + 1)}
                    >
                      下一页
                    </CButton>
                  </CSpace>
                )
              : undefined
          }
        />
        <div ref={setHost} style={{ display: "contents" }} />
      </div>
    </CSpace>
  );
}
