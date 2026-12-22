import { useMemo, useState } from "react";
import { Input, Message, Select, type TableColumnData } from "@cedar-design/ui-react";

interface StationRow {
  key: string;
  name: string;
  region: "East" | "South" | "North";
  owner: string;
  load: number;
  status: "online" | "maintenance";
}

const initialRows: StationRow[] = [
  { key: "ST-101", name: "Hongqiao Supercharge Hub", region: "East", owner: "Liam", load: 82, status: "online" },
  { key: "ST-102", name: "Nanshan Tech Swap Depot", region: "South", owner: "Maya", load: 68, status: "online" },
  { key: "ST-103", name: "Yizhuang Heavy-Truck Port", region: "North", owner: "Noah", load: 35, status: "maintenance" },
];

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [rows, setRows] = useState(initialRows);
  const [filters, setFilters] = useState<{ keyword?: string; region?: string; status?: string }>({});
  const [editing, setEditing] = useState<StationRow | null>(null);

  const filteredRows = useMemo(
    () =>
      rows.filter((row) => {
        const kw = (filters.keyword ?? "").trim().toLowerCase();
        if (kw && !row.name.toLowerCase().includes(kw) && !row.key.toLowerCase().includes(kw)) return false;
        if (filters.region && row.region !== filters.region) return false;
        if (filters.status && row.status !== filters.status) return false;
        return true;
      }),
    [rows, filters],
  );

  const columns: TableColumnData[] = [
    { title: "Station ID", dataIndex: "key", width: 110 },
    {
      title: "Station Name",
      dataIndex: "name",
      render: ({ record }) =>
        detailHref ? (
          <CLink data-docs-link href={detailHref(String(record.key ?? ""))} status="primary">
            {record.name}
          </CLink>
        ) : (
          record.name
        ),
    },
    { title: "Region", dataIndex: "region", width: 100 },
    { title: "Owner", dataIndex: "owner", width: 100 },
    {
      title: "Live Load",
      dataIndex: "load",
      width: 150,
      render: ({ record }) => <CProgress percent={record.load} size="sm" />,
    },
    {
      title: "Status",
      dataIndex: "status",
      width: 120,
      render: ({ record }) => (
        <CTag color={record.status === "online" ? "green" : "orange"}>
          {record.status === "online" ? "Online" : "Maintenance"}
        </CTag>
      ),
    },
    {
      title: "Actions",
      width: 160,
      render: ({ record }) => (
        <CSpace size="xs">
          <CButton size="sm" variant="text" onClick={() => setEditing({ ...(record as StationRow) })}>
            Edit
          </CButton>
          <CPopconfirm
            content="Archive this station record?"
            onConfirm={() => {
              setRows((prev) => prev.filter((item) => item.key !== record.key));
              Message.success(`Archived ${record.name}`);
            }}
          >
            <CButton size="sm" variant="text" status="danger">
              Archive
            </CButton>
          </CPopconfirm>
        </CSpace>
      ),
    },
  ];

  function saveEdit() {
    if (!editing || !editing.name.trim()) return;
    setRows((prev) => {
      const exists = prev.some((item) => item.key === editing.key);
      return exists ? prev.map((item) => (item.key === editing.key ? editing : item)) : [editing, ...prev];
    });
    setEditing(null);
    Message.success("Station ledger updated");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Station Asset Query List"
        subtitle="Structured filtering, in-context drawer editing, and guarded archival"
        extra={
          <CButton
            status="primary"
            variant="default"
            onClick={() =>
              setEditing({
                key: `ST-${104 + rows.length}`,
                name: "",
                region: "East",
                owner: "Liam",
                load: 50,
                status: "online",
              })
            }
          >
            New Station
          </CButton>
        }
      />

      <CCard>
        <CFilterForm
          collapsible={false}
          changeDebounce={0}
          value={filters}
          onValueChange={(next) => setFilters(next as typeof filters)}
          fields={[
            { field: "keyword", label: "Keyword", component: Input, props: { placeholder: "Search station name or ID", clearable: true } },
            {
              field: "region",
              label: "Region",
              component: Select,
              props: {
                placeholder: "All Regions",
                clearable: true,
                options: [
                  { label: "East", value: "East" },
                  { label: "South", value: "South" },
                  { label: "North", value: "North" },
                ],
              },
            },
            {
              field: "status",
              label: "Status",
              component: Select,
              props: {
                placeholder: "All Statuses",
                clearable: true,
                options: [
                  { label: "Online", value: "online" },
                  { label: "Maintenance", value: "maintenance" },
                ],
              },
            },
          ]}
          actions={
            <CButton variant="outline" onClick={() => setFilters({})}>
              Reset Filters
            </CButton>
          }
        />
      </CCard>

      <CTable
        data={filteredRows}
        columns={columns}
        pagination={false}
        empty={
          <CEmpty description="No stations match the active filters">
            <CButton size="sm" variant="outline" onClick={() => setFilters({})}>
              Clear Filters
            </CButton>
          </CEmpty>
        }
      />

      <CDrawer
        open={!!editing}
        title={editing ? `Edit Station · ${editing.key}` : "Edit Station"}
        width={420}
        onOpenChange={(open) => !open && setEditing(null)}
        onConfirm={saveEdit}
      >
        {editing && (
          <CForm layout="vertical">
            <CFormItem label="Station Name" required>
              <CInput
                aria-label="Station Name"
                value={editing.name}
                placeholder="Enter station name"
                onValueChange={(val) => setEditing({ ...editing, name: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="Owner">
              <CInput
                aria-label="Owner"
                value={editing.owner}
                onValueChange={(val) => setEditing({ ...editing, owner: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="Operating Status">
              <CRadioGroup
                aria-label="Drawer operating status"
                variant="enclosed"
                value={editing.status}
                options={[
                  { label: "Online", value: "online" },
                  { label: "Maintenance", value: "maintenance" },
                ]}
                onValueChange={(val) => setEditing({ ...editing, status: val as StationRow["status"] })}
              />
            </CFormItem>
          </CForm>
        )}
      </CDrawer>
    </CSpace>
  );
}
