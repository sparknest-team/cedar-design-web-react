import { useMemo, useState } from "react";
import { Input, Message, Select, type TableColumnData } from "@cedar-design/ui-react";

interface StationRow {
  key: string;
  name: string;
  region: string;
  owner: string;
  bays: number;
  status: "Running" | "Building" | "Maintenance";
}

type FilterState = {
  keyword?: string;
  region?: string;
  status?: string;
} & Record<string, unknown>;

const initialRows: StationRow[] = [
  { key: "ST-201", name: "Shanghai Hongqiao Swap Hub", region: "East", owner: "Liam", bays: 21, status: "Running" },
  { key: "ST-202", name: "Suzhou Park Supercharger", region: "East", owner: "Noah", bays: 12, status: "Building" },
  { key: "ST-203", name: "Shenzhen Bay Swap Hub", region: "South", owner: "Emma", bays: 21, status: "Running" },
  { key: "ST-204", name: "Guangzhou Pazhou Supercharger", region: "South", owner: "Liam", bays: 16, status: "Maintenance" },
  { key: "ST-205", name: "Hangzhou Future Tech Hub", region: "East", owner: "Emma", bays: 21, status: "Running" },
];

const emptyFilter: FilterState = { keyword: "", region: undefined, status: undefined };
const defaultDraft: StationRow = { key: "", name: "", region: "East", owner: "Liam", bays: 16, status: "Building" };

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [filter, setFilter] = useState<FilterState>(emptyFilter);
  const [applied, setApplied] = useState<FilterState>(emptyFilter);
  const [selected, setSelected] = useState<Array<string | number>>([]);
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [colMgrOpen, setColMgrOpen] = useState(false);
  const [rows, setRows] = useState<StationRow[]>(initialRows);
  const [visibleKeys, setVisibleKeys] = useState<string[]>([
    "key",
    "name",
    "region",
    "owner",
    "bays",
    "status",
    "actions",
  ]);
  const [draft, setDraft] = useState<StationRow>(defaultDraft);

  const fields = [
    {
      component: Input,
      field: "keyword",
      label: "Keyword",
      props: { placeholder: "Name / ID / Owner", clearable: true },
    },
    {
      component: Select,
      field: "region",
      label: "Region",
      props: {
        clearable: true,
        placeholder: "All Regions",
        options: [
          { label: "East", value: "East" },
          { label: "South", value: "South" },
        ],
      },
    },
    {
      component: Select,
      field: "status",
      label: "Status",
      props: {
        clearable: true,
        placeholder: "All Statuses",
        options: [
          { label: "Running", value: "Running" },
          { label: "Building", value: "Building" },
          { label: "Maintenance", value: "Maintenance" },
        ],
      },
    },
  ];

  function search(nextFilter = filter) {
    setApplied({ ...nextFilter });
    setPage(1);
    setSelected([]);
  }

  function reset() {
    setFilter(emptyFilter);
    search(emptyFilter);
  }

  function openEdit(row?: StationRow) {
    setDraft(row ? { ...row } : { ...defaultDraft });
    setDrawerOpen(true);
  }

  function saveRow() {
    if (!draft.name.trim()) {
      Message.warning("Please enter a station name");
      return false;
    }
    if (draft.key) {
      setRows((prev) => prev.map((r) => (r.key === draft.key ? { ...draft } : r)));
    } else {
      setRows((prev) => [{ ...draft, key: `ST-${200 + prev.length + 1}` }, ...prev]);
    }
    Message.success("Station ledger saved");
    return true;
  }

  function batchOnline() {
    setRows((prev) => prev.map((r) => (selected.includes(r.key) ? { ...r, status: "Running" } : r)));
    Message.success(`Set ${selected.length} stations to Running`);
    setSelected([]);
  }

  function removeRow(key: string) {
    setRows((prev) => prev.filter((r) => r.key !== key));
    setSelected((prev) => prev.filter((k) => k !== key));
    Message.info(`Archived ${key}`);
  }

  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        const kw = applied.keyword?.trim().toLowerCase();
        const hitKw = !kw || [row.key, row.name, row.owner].some((v) => v.toLowerCase().includes(kw));
        const hitRegion = !applied.region || row.region === applied.region;
        const hitStatus = !applied.status || row.status === applied.status;
        return hitKw && hitRegion && hitStatus;
      }),
    [rows, applied],
  );

  const pageRows = useMemo(() => filtered.slice((page - 1) * 4, page * 4), [filtered, page]);

  function handleMore(val: string) {
    if (val === "csv") Message.success(`Exported ${filtered.length} filtered records`);
    if (val === "cols") setColMgrOpen(true);
  }

  const allColumns: Array<TableColumnData & { colKey: string }> = [
    { colKey: "key", title: "ID", dataIndex: "key" },
    {
      colKey: "name",
      title: "Station Name",
      dataIndex: "name",
      render: ({ record }) =>
        detailHref ? (
          <CLink data-docs-link href={detailHref(String(record.key ?? ""))} status="primary">
            {String(record.name ?? "")}
          </CLink>
        ) : (
          String(record.name ?? "")
        ),
    },
    { colKey: "region", title: "Region", dataIndex: "region" },
    { colKey: "owner", title: "Owner", dataIndex: "owner" },
    { colKey: "bays", title: "Bays / Terminals", dataIndex: "bays" },
    {
      colKey: "status",
      title: "Status",
      render: ({ record }) => (
        <CTag color={record.status === "Running" ? "green" : record.status === "Maintenance" ? "orange" : "blue"}>
          {String(record.status ?? "")}
        </CTag>
      ),
    },
    {
      colKey: "actions",
      title: "Actions",
      render: ({ record }) => (
        <CSpace>
          <CButton size="sm" variant="outline" onClick={() => openEdit(record as StationRow)}>
            Edit
          </CButton>
          <CPopconfirm content="Archive this station record?" onConfirm={() => removeRow(String(record.key ?? ""))}>
            <CButton size="sm" status="danger" variant="outline">
              Archive
            </CButton>
          </CPopconfirm>
        </CSpace>
      ),
    },
  ];

  const columns = allColumns.filter((col) => visibleKeys.includes(col.colKey));

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Station Asset Ledger"
        subtitle="FilterForm multi-field search, batch operations, and drawer editing"
        showBack={false}
        extra={
          <CSplitButton
            placement="bottom-end"
            onClick={() => openEdit()}
            onSelect={(val) => handleMore(String(val))}
            content={
              <>
                <CMenuOption label="Export Filtered CSV" value="csv" />
                <CMenuOption label="Column Settings" value="cols" />
              </>
            }
          >
            New Station
          </CSplitButton>
        }
      />

      <CCard>
        <CFilterForm
          value={filter}
          fields={fields}
          collapsible={false}
          changeDebounce={0}
          onValueChange={(next) => setFilter(next as FilterState)}
          actions={
            <>
              <CButton variant="outline" onClick={reset}>
                Reset
              </CButton>
              <CButton status="primary" variant="default" onClick={() => search()}>
                Search
              </CButton>
            </>
          }
        />
      </CCard>

      <CSection
        title={`Results (${filtered.length})`}
        extra={
          <CButton size="sm" disabled={!selected.length} onClick={batchOnline}>
            Set Selected Running ({selected.length})
          </CButton>
        }
      >
        <CCard
          footer={
            <CPagination
              modelValue={page}
              total={filtered.length}
              pageSize={4}
              onModelValueChange={setPage}
            />
          }
        >
          <CTable
            rowKey="key"
            columns={columns}
            data={pageRows}
            pagination={false}
            selectedKeys={selected}
            onSelectedKeysChange={setSelected}
            rowSelection={{ type: "checkbox", showCheckedAll: true }}
            empty={<CEmpty description="No matching stations found. Clear filters and retry." />}
          />
        </CCard>
      </CSection>

      <CDialog
        open={colMgrOpen}
        title="Customize Visible Columns"
        onOpenChange={setColMgrOpen}
        onConfirm={() => setColMgrOpen(false)}
      >
        <CCheckboxGroup
          aria-label="Visible columns"
          value={visibleKeys}
          onValueChange={(vals) => setVisibleKeys((vals ?? []).map(String))}
          options={[
            { label: "ID", value: "key", disabled: true },
            { label: "Station Name", value: "name", disabled: true },
            { label: "Region", value: "region" },
            { label: "Owner", value: "owner" },
            { label: "Bays / Terminals", value: "bays" },
            { label: "Status", value: "status" },
            { label: "Actions", value: "actions", disabled: true },
          ]}
        />
      </CDialog>

      <CDrawer
        open={drawerOpen}
        width={400}
        title={draft.key ? `Edit ${draft.key}` : "New Station"}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        beforeClose={({ action }) => (action === "confirm" ? saveRow() : true)}
      >
        <CForm layout="vertical">
          <CFormItem label="Station Name" required>
            <CInput
              aria-label="Station Name"
              value={draft.name}
              placeholder="Enter station name"
              onValueChange={(val) => setDraft({ ...draft, name: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="Region">
            <CSelect
              aria-label="Region"
              value={draft.region}
              options={[
                { label: "East", value: "East" },
                { label: "South", value: "South" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, region: String(val ?? "East") })}
            />
          </CFormItem>
          <CFormItem label="Owner">
            <CInput
              aria-label="Owner"
              value={draft.owner}
              onValueChange={(val) => setDraft({ ...draft, owner: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="Terminals">
            <CInputNumber
              aria-label="Terminals"
              value={draft.bays}
              min={1}
              max={60}
              onValueChange={(val) => setDraft({ ...draft, bays: Number(val ?? 16) })}
            />
          </CFormItem>
        </CForm>
      </CDrawer>
    </CSpace>
  );
}
