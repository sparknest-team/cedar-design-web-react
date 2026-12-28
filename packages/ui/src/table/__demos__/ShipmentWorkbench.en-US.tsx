import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const initialRows = [
  {
    key: "01",
    name: "Inspect showroom equipment",
    department: "Operations department",
    status: "Pending",
  },
  {
    key: "02",
    name: "Verify website interactions",
    department: "Engineering",
    status: "Active",
  },
  {
    key: "03",
    name: "Brand asset review",
    department: "Design",
    status: "Pending",
  },
  {
    key: "04",
    name: "Review mobile experience",
    department: "Engineering",
    status: "Completed",
  },
  {
    key: "05",
    name: "Room equipment maintenance",
    department: "Operations department",
    status: "Active",
  },
];
type Task = (typeof initialRows)[number];
const options = ["All", "Pending", "Active", "Completed"].map((value) => ({
  value,
  label: value,
}));
const empty = { keyword: "", status: "All" };
function filterTasks(rows: Task[], filter: typeof empty) {
  return rows.filter(
    (row) =>
      (row.name + " " + row.department).includes(filter.keyword) &&
      (filter.status === "All" || row.status === filter.status),
  );
}
export default function ShipmentWorkbench() {
  const [rows, setRows] = useState(initialRows),
    [draft, setDraft] = useState(empty),
    [applied, setApplied] = useState(empty);
  const [message, setMessage] = useState(
    "Shows all tasks. Enter filters and click Search.",
  );
  const filtered = filterTasks(rows, applied);
  const completed = rows.filter((row) => row.status === "Completed").length;
  function search() {
    const filter = { ...draft, keyword: draft.keyword.trim() };
    setApplied(filter);
    setMessage(
      `Search complete. Matches: ${filterTasks(rows, filter).length} tasks.`,
    );
  }
  function clear() {
    setDraft(empty);
    setApplied(empty);
    setMessage("Filters cleared.");
  }
  function reset() {
    setRows(initialRows);
    clear();
    setMessage("Tasks and filters restored. Try again.");
  }
  function finish(row: Pick<Task, "name" | "key">) {
    setRows((previous) =>
      previous.map((item) =>
        item.key === row.key ? { ...item, status: "Completed" } : item,
      ),
    );
    setMessage(`Completed "${row.name}", counts and list synchronized.`);
  }
  const columns: TableColumnData[] = [
    { title: "Task", dataIndex: "name" },
    { title: "Department", dataIndex: "department" },
    { title: "Status", dataIndex: "status" },
    {
      title: "Action",
      render: ({ record }) => (
        <CButton
          disabled={record.status === "Completed"}
          aria-label={`Done ${record.name}`}
          onClick={() => finish({ name: String(record.name), key: String(record.key) })}
        >
          Done
        </CButton>
      ),
    },
  ];
  return (
    <section
      aria-label="Linked inspection tasks"
      style={{ minWidth: 0, width: "100%" }}
    >
      <div
        style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}
      >
        {[
          ["All", rows.length],
          ["Completed", completed],
          ["Current result", filtered.length],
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
        <CForm.Item label="Search tasks or departments">
          <CInput
            editMode="direct"
            placeholder="Search tasks or departments"
            clearable
            value={draft.keyword}
            onValueChange={(value) =>
              setDraft({ ...draft, keyword: String(value ?? "") })
            }
          />
        </CForm.Item>
        <CForm.Item label="Task status">
          <CSelect
            editMode="direct"
            options={options}
            value={draft.status}
            onValueChange={(value) =>
              setDraft({ ...draft, status: String(value ?? "All") })
            }
          />
        </CForm.Item>
        <CSpace wrap>
          <CButton htmlType="submit" status="primary">
            Search tasks
          </CButton>
          <CButton onClick={clear}>Clear filters</CButton>
          <CButton onClick={reset}>Restore all tasks</CButton>
        </CSpace>
      </CForm>
      <p role="status" aria-live="polite">
        {message}
      </p>
      <CTable data={filtered} columns={columns} pagination={false} />
      {!filtered.length && (
        <p>No matching tasks. Change the keyword or clear the filters.</p>
      )}
      <small
        style={{
          display: "block",
          marginTop: 8,
          color: "var(--c-sys-color-content-secondary)",
        }}
      >
        Search Operations, complete a task, then filter by status. Both counts
        and results use the same local tasks.
      </small>
    </section>
  );
}
