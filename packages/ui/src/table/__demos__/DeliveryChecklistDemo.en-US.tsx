import type { TableCoreColumn } from "@cedar-design/ui-react/table/core";
import { useTableSorting } from "@cedar-design/ui-react/table/features/sort";
import { sortTableData } from "@cedar-design/ui-react/table/features/sort/client";
import { useTableFilters } from "@cedar-design/ui-react/table/features/filter";
import { filterTableData } from "@cedar-design/ui-react/table/features/filter/client";

const rows = [
  { key: "a", task: "Update docs", days: 3, status: "pending" },
  { key: "b", task: "Publish preview", days: 1, status: "done" },
  { key: "c", task: "Review budget", days: 2, status: "pending" },
];
const columns: TableCoreColumn[] = [
  { dataIndex: "task", title: "Task", minWidth: 140 },
  { dataIndex: "days", title: "Estimated days", width: 110 },
];
const sorting = [
  {
    dataIndex: "days",
    sortable: {
      sortDirections: ["ascend", "descend"] as ("ascend" | "descend")[],
      defaultSortOrder: "ascend" as const,
    },
  },
];
const filtering = [
  {
    dataIndex: "status",
    filterable: {
      defaultFilteredValue: [] as string[],
      filter: (values: string[], row: { [key: string]: unknown }) =>
        values.includes(String(row.status)),
    },
  },
];

export default function DeliveryChecklist() {
  const { sorter, setSorter } = useTableSorting({ columns: sorting });
  const { filters, setFilter } = useTableFilters({ columns: filtering });
  const data = sortTableData(
    filterTableData(rows, filters, filtering),
    sorter,
    sorting,
  );
  return (
    <section>
      <CSpace wrap style={{ marginBottom: 12 }}>
        <CButton
          onClick={() =>
            setSorter(
              "days",
              sorter?.direction === "ascend" ? "descend" : "ascend",
            )
          }
        >
          Toggle duration order
        </CButton>
        <CCheckbox
          checked={Boolean(filters.status?.length)}
          onValueChange={(v) =>
            setFilter("status", v === true ? ["pending"] : [])
          }
        >
          Pending tasks only
        </CCheckbox>
      </CSpace>
      <CTableCore
        columns={columns}
        data={data}
        aria-label="Delivery checklist"
      />
    </section>
  );
}
