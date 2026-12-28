import {
  useTableColumnManager,
  type ColumnDefinitions,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const defaultColumns: ManagedTableColumn[] = [
  {
    dataIndex: "employeeId",
    title: "Employee ID",
    manager: { required: true },
    fixed: "left",
    width: 110,
  },
  { dataIndex: "name", title: "Name", minWidth: 140 },
  { dataIndex: "department", title: "Department", width: 140 },
  { dataIndex: "position", title: "Job title", minWidth: 160 },
  { dataIndex: "phone", title: "Phone number", width: 150 },
  {
    dataIndex: "status",
    title: "Status",
    width: 100,
    render: ({ record }) => (
      <CTag color={record.status === "Active employee" ? "green" : "gray"} size="sm">
        {String(record.status)}
      </CTag>
    ),
  },
];

const columnDefinitions: ColumnDefinitions = [
  {
    dataIndex: "employeeId",
    title: "Employee ID",
    tip: "Required rule from defaultColumns",
  },
  { dataIndex: "name", title: "Name" },
  { dataIndex: "department", title: "Department" },
  { dataIndex: "position", title: "Job title" },
  { dataIndex: "phone", title: "Phone number" },
  { dataIndex: "status", title: "Status" },
  { dataIndex: "joinedAt", title: "Start date" },
  { dataIndex: "remark", title: "Notes", tip: "Add this optional column from the dialog." },
];

const data = [
  {
    key: "E-1001",
    employeeId: "E-1001",
    name: "Alex Zhang",
    department: "Product engineering",
    position: "Frontend engineer",
    phone: "138****1024",
    status: "Active employee",
    joinedAt: "2023-04-18",
    remark: "Maintains the component library and application infrastructure.",
  },
  {
    key: "E-1002",
    employeeId: "E-1002",
    name: "Sam Lee",
    department: "Quality assurance",
    position: "Test engineer",
    phone: "139****3072",
    status: "Active employee",
    joinedAt: "2022-11-07",
    remark: "Maintains the automated testing platform.",
  },
  {
    key: "E-1003",
    employeeId: "E-1003",
    name: "Chris Wang",
    department: "Data platform department",
    position: "Data analyst",
    phone: "136****8841",
    status: "Former employee",
    joinedAt: "2021-08-23",
    remark: "Former project member",
  },
];

export default function ColumnManagerDemo() {
  const manager = useTableColumnManager({
    defaultColumns,
    columnDefinitions,
    columnDefaults: { width: 130, ellipsis: true },
    createColumn: definition =>
      definition.dataIndex === "remark"
        ? {
            dataIndex: definition.dataIndex,
            title: definition.title,
            minWidth: 220,
            width: undefined,
          }
        : { dataIndex: definition.dataIndex, title: definition.title },
  });

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        Ungrouped columns use a flat array. Employee ID is required and pinned on the left. Notes and start date are
        hidden initially. Search, show, reorder, pin, delete or rename columns and retain their widths.
      </CAlert>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <CButton status="secondary" size="sm" onClick={manager.open}>
          Manage columns
        </CButton>
        <CLink onClick={manager.resetToDefault}>Restore defaults</CLink>
        <span style={{ marginLeft: "auto", color: "var(--c-sys-color-content-tertiary)" }}>
          Displayed {manager.leafColumns.length} / {columnDefinitions.length} Columns
        </span>
      </div>

      <CTable
        columns={manager.columns}
        extraColumn
        columnResizable
        data={data}
        pagination={false}
        bordered={{ cell: true, headerCell: true }}
        size="xs"
        onColumnResize={manager.handleColumnResize}
        renderExtraHeader={() => (
          <CButton variant="text" size="xs" aria-label="Manage columns" onClick={manager.open}>
            <CIconSettings />
          </CButton>
        )}
        renderActions={({ column, dataIndex }) => (
          <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)} />
        )}
      />

      <CTableColumnManager ref={manager.managerRef} {...manager.managerProps} />
    </CSpace>
  );
}
