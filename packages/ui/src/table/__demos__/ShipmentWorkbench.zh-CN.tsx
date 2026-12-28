import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const initialRows = [
  { key: "01", name: "展厅设备巡检", department: "运营部", status: "待处理" },
  { key: "02", name: "网站交互验收", department: "研发部", status: "进行中" },
  { key: "03", name: "品牌物料审核", department: "设计部", status: "待处理" },
  { key: "04", name: "移动端体验走查", department: "研发部", status: "已完成" },
  { key: "05", name: "会议室设备维护", department: "运营部", status: "进行中" },
];
type Task = (typeof initialRows)[number];
const options = ["全部", "待处理", "进行中", "已完成"].map((value) => ({
  value,
  label: value,
}));
const empty = { keyword: "", status: "全部" };
function filterTasks(rows: Task[], filter: typeof empty) {
  return rows.filter(
    (row) =>
      (row.name + " " + row.department).includes(filter.keyword) &&
      (filter.status === "全部" || row.status === filter.status),
  );
}
export default function ShipmentWorkbench() {
  const [rows, setRows] = useState(initialRows),
    [draft, setDraft] = useState(empty),
    [applied, setApplied] = useState(empty);
  const [message, setMessage] = useState("显示全部任务。输入条件后点击查询。");
  const filtered = filterTasks(rows, applied);
  const completed = rows.filter((row) => row.status === "已完成").length;
  function search() {
    const filter = { ...draft, keyword: draft.keyword.trim() };
    setApplied(filter);
    setMessage(`查询完成，找到 ${filterTasks(rows, filter).length} 条任务。`);
  }
  function clear() {
    setDraft(empty);
    setApplied(empty);
    setMessage("已清空筛选条件。");
  }
  function reset() {
    setRows(initialRows);
    clear();
    setMessage("任务和筛选已恢复，可以重新演示。");
  }
  function finish(row: Pick<Task, "name" | "key">) {
    setRows((previous) =>
      previous.map((item) =>
        item.key === row.key ? { ...item, status: "已完成" } : item,
      ),
    );
    setMessage(`已完成“${row.name}”，统计与列表已同步。`);
  }
  const columns: TableColumnData[] = [
    { title: "任务", dataIndex: "name" },
    { title: "部门", dataIndex: "department" },
    { title: "状态", dataIndex: "status" },
    {
      title: "操作",
      render: ({ record }) => (
        <CButton
          disabled={record.status === "已完成"}
          aria-label={`完成${record.name}`}
          onClick={() => finish({ name: String(record.name), key: String(record.key) })}
        >
          完成
        </CButton>
      ),
    },
  ];
  return (
    <section
      aria-label="巡检任务数据联动"
      style={{ minWidth: 0, width: "100%" }}
    >
      <div
        style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}
      >
        {[
          ["全部", rows.length],
          ["已完成", completed],
          ["当前结果", filtered.length],
        ].map(([label, value]) => (
          <span
            key={label}
            style={{
              padding: "12px 16px",
              background: "var(--c-sys-color-surface-muted)",
              borderRadius: 8,
            }}
          >
            {label}{" "}
            <strong style={{ marginLeft: 8, color: "var(--c-sys-color-action-primary)" }}>
              {value}
            </strong>
          </span>
        ))}
      </div>
      <CForm model={applied} layout="vertical" onSubmit={search}>
        <CForm.Item label="搜索任务或部门">
          <CInput
            editMode="direct"
            placeholder="搜索任务或部门"
            clearable
            value={draft.keyword}
            onValueChange={(value) =>
              setDraft({ ...draft, keyword: String(value ?? "") })
            }
          />
        </CForm.Item>
        <CForm.Item label="任务状态">
          <CSelect
            editMode="direct"
            options={options}
            value={draft.status}
            onValueChange={(value) =>
              setDraft({ ...draft, status: String(value ?? "全部") })
            }
          />
        </CForm.Item>
        <CSpace wrap>
          <CButton htmlType="submit" status="primary">
            查询任务
          </CButton>
          <CButton onClick={clear}>清空筛选</CButton>
          <CButton onClick={reset}>恢复全部任务</CButton>
        </CSpace>
      </CForm>
      <p role="status" aria-live="polite">
        {message}
      </p>
      <CTable data={filtered} columns={columns} pagination={false} />
      {!filtered.length && (
        <p>没有匹配任务。修改关键词或点击“清空筛选”恢复结果。</p>
      )}
      <small
        style={{
          display: "block",
          marginTop: 8,
          color: "var(--c-sys-color-content-secondary)",
        }}
      >
        先查询“运营部”，完成一条任务，再用状态过滤；统计与结果来自同一份本地任务数据。
      </small>
    </section>
  );
}
