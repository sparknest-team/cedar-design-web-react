import { useEffect, useRef, useState } from "react";
import {
  useTableColumnManager,
  type ColumnDefinitions,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const STORAGE_KEY = "cedar-demo:table-column-manager:with-table-header-menu";

const priorityColor = (value: string) => {
  if (value === "P0") return "red";
  if (value === "P1") return "orange";
  return "gray";
};

const statusColor = (value: string) => {
  if (value === "Active") return "blue";
  if (value === "Completed") return "green";
  if (value === "Blocked") return "red";
  return "gray";
};

const defaultColumns: ManagedTableColumn[] = [
  {
    title: "Information",
    children: [
      {
        dataIndex: "priority",
        title: "Priority",
        manager: { required: true },
        fixed: "left",
        width: 120,
        render: ({ record }) => (
          <CTag color={priorityColor(String(record.priority))} size="sm">
            {String(record.priority)}
          </CTag>
        ),
      },
      {
        dataIndex: "name",
        title: "Name",
        minWidth: 200,
      },
      {
        dataIndex: "bizLine",
        title: "Business line",
        width: 120,
      },
    ],
  },
  {
    title: "People and status",
    children: [
      {
        dataIndex: "owner",
        title: "Owner",
        width: 100,
      },
      {
        dataIndex: "updatedAt",
        title: "Updated at",
        minWidth: 140,
      },
      {
        dataIndex: "status",
        title: "Status",
        fixed: "right",
        width: 120,
        render: ({ record }) => (
          <CTag color={statusColor(String(record.status))} size="sm">
            {String(record.status)}
          </CTag>
        ),
      },
    ],
  },
];

const columnDefinitions: ColumnDefinitions = [
  {
    key: "base",
    title: "Information",
    children: [
      {
        dataIndex: "priority",
        title: "Priority",
        tip: "Required rule from defaultColumns",
      },
      { dataIndex: "name", title: "Name" },
      { dataIndex: "bizLine", title: "Business line" },
      {
        dataIndex: "description",
        title: "Task description",
        tip: "Optional candidate column with custom width via createColumn",
      },
    ],
  },
  {
    key: "people",
    title: "People and status",
    children: [
      { dataIndex: "owner", title: "Owner" },
      { dataIndex: "updatedAt", title: "Updated at" },
      { dataIndex: "status", title: "Status" },
      { dataIndex: "deadline", title: "Deadline" },
    ],
  },
];

const data = [
  {
    key: "A",
    priority: "P0",
    name: "Task A",
    bizLine: "Trade",
    description: "Repair the payment flow and add error monitoring.",
    owner: "Alex Zhang",
    updatedAt: "2026-07-21 10:30",
    status: "Active",
    deadline: "2026-08-10",
  },
  {
    key: "B",
    priority: "P1",
    name: "Task B",
    bizLine: "Logistics",
    description: "Improve inventory synchronization across warehouses.",
    owner: "Sam Lee",
    updatedAt: "2026-07-22 14:00",
    status: "Completed",
    deadline: "2026-08-05",
  },
  {
    key: "C",
    priority: "P0",
    name: "Task C",
    bizLine: "Trade",
    description: "Investigate duplicate order submissions during peak hours.",
    owner: "Chris Wang",
    updatedAt: "2026-07-25 09:15",
    status: "Blocked",
    deadline: "2026-08-12",
  },
];

export default function ColumnManagerGrouped() {
  const [fit, setFit] = useState(true);
  const [tableLayout, setTableLayout] = useState<"fixed" | "auto">("fixed");
  const storageReady = useRef(false);

  const manager = useTableColumnManager({
    defaultColumns,
    columnDefinitions,
    columnDefaults: { width: 140, ellipsis: true },
    createColumn: definition =>
      definition.dataIndex === "description"
        ? {
            dataIndex: definition.dataIndex,
            title: definition.title,
            minWidth: 240,
            width: undefined,
          }
        : { dataIndex: definition.dataIndex, title: definition.title },
  });

  const { restore, state } = manager;

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw && active) await restore(JSON.parse(raw));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      } finally {
        if (active) storageReady.current = true;
      }
    })();
    return () => {
      active = false;
    };
  }, [restore]);

  useEffect(() => {
    if (!storageReady.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in preview environments.
    }
  }, [state]);

  const resetToDefault = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    manager.resetToDefault();
  };

  return (
    <CSpace direction="column" size="md">
      <CAlert status="info" showIcon={false}>
        Priority stays pinned to the left and Status to the right. Name and Updated at can grow from their minimum
        widths. Turn on fit to distribute extra space among flexible columns. The 28px action column keeps its width.
        In auto layout the browser sizes columns to their content. Switch to fixed layout to drag the resize handles.
      </CAlert>

      <CSpace wrap size={16} align="center">
        <CButton status="secondary" size="sm" onClick={manager.open}>
          Manage columns
        </CButton>
        <CLink onClick={resetToDefault}>Reset</CLink>
        <CSwitch
          value={fit}
          onValueChange={val => setFit(Boolean(val))}
          checkedText="fit"
          uncheckedText="fit"
          size="sm"
          aria-label="Fit columns"
        />
        <CSwitch
          value={tableLayout === "fixed"}
          onValueChange={val => setTableLayout(val ? "fixed" : "auto")}
          checkedText="fixed"
          uncheckedText="auto"
          size="sm"
          aria-label="Table layout"
        />
        <span style={{ color: "var(--c-sys-color-content-tertiary)", marginLeft: 8 }}>
          Active columns: {manager.leafColumns.length}
        </span>
      </CSpace>

      <CSpace wrap size={8} align="center">
        {manager.leafColumns.map(col => (
          <CTag key={col.dataIndex} size="sm" color="gray">
            {col.title}
            {col.width ? ` · ${col.width}px` : ""}
            {col.fixed ? ` (${col.fixed === "left" ? "Pinned left" : "Pinned right"})` : ""}
          </CTag>
        ))}
      </CSpace>

      <CTable
        columns={manager.columns}
        extraColumn
        columnResizable
        data={data}
        pagination={false}
        bordered={{ cell: true, headerCell: true }}
        fit={fit}
        tableLayout={tableLayout}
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
