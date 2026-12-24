import { useMemo, useState } from "react";
import { Input, Message, Select, type TableColumnData } from "@cedar-design/ui-react";

interface StationRow {
  key: string;
  name: string;
  region: string;
  owner: string;
  bays: number;
  status: "运行中" | "建设中" | "维护中";
}

type FilterState = {
  keyword?: string;
  region?: string;
  status?: string;
} & Record<string, unknown>;

const initialRows: StationRow[] = [
  { key: "ST-201", name: "上海虹桥枢纽换电站", region: "华东", owner: "孟帅", bays: 21, status: "运行中" },
  { key: "ST-202", name: "苏州工业园超充站", region: "华东", owner: "吴甲明", bays: 12, status: "建设中" },
  { key: "ST-203", name: "深圳湾科技园换电站", region: "华南", owner: "陈琳", bays: 21, status: "运行中" },
  { key: "ST-204", name: "广州琶洲会展超充站", region: "华南", owner: "孟帅", bays: 16, status: "维护中" },
  { key: "ST-205", name: "杭州未来科技城站", region: "华东", owner: "陈琳", bays: 21, status: "运行中" },
];

const emptyFilter: FilterState = { keyword: "", region: undefined, status: undefined };
const defaultDraft: StationRow = { key: "", name: "", region: "华东", owner: "孟帅", bays: 16, status: "建设中" };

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
      label: "关键词",
      props: { placeholder: "站名 / 编号 / 负责人", clearable: true },
    },
    {
      component: Select,
      field: "region",
      label: "所属区域",
      props: {
        clearable: true,
        placeholder: "全部区域",
        options: [
          { label: "华东", value: "华东" },
          { label: "华南", value: "华南" },
        ],
      },
    },
    {
      component: Select,
      field: "status",
      label: "运行状态",
      props: {
        clearable: true,
        placeholder: "全部状态",
        options: [
          { label: "运行中", value: "运行中" },
          { label: "建设中", value: "建设中" },
          { label: "维护中", value: "维护中" },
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
      Message.warning("请输入场站名称");
      return false;
    }
    if (draft.key) {
      setRows((prev) => prev.map((r) => (r.key === draft.key ? { ...draft } : r)));
    } else {
      setRows((prev) => [{ ...draft, key: `ST-${200 + prev.length + 1}` }, ...prev]);
    }
    Message.success("台账已保存");
    return true;
  }

  function batchOnline() {
    setRows((prev) => prev.map((r) => (selected.includes(r.key) ? { ...r, status: "运行中" } : r)));
    Message.success(`已批量上线 ${selected.length} 座场站`);
    setSelected([]);
  }

  function removeRow(key: string) {
    setRows((prev) => prev.filter((r) => r.key !== key));
    setSelected((prev) => prev.filter((k) => k !== key));
    Message.info(`已归档 ${key}`);
  }

  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        const kw = applied.keyword?.trim();
        const hitKw = !kw || [row.key, row.name, row.owner].some((v) => v.includes(kw));
        const hitRegion = !applied.region || row.region === applied.region;
        const hitStatus = !applied.status || row.status === applied.status;
        return hitKw && hitRegion && hitStatus;
      }),
    [rows, applied],
  );

  const pageRows = useMemo(() => filtered.slice((page - 1) * 4, page * 4), [filtered, page]);

  function handleMore(val: string) {
    if (val === "csv") Message.success(`已导出当前筛选的 ${filtered.length} 条记录`);
    if (val === "cols") setColMgrOpen(true);
  }

  const allColumns: Array<TableColumnData & { colKey: string }> = [
    { colKey: "key", title: "编号", dataIndex: "key" },
    {
      colKey: "name",
      title: "场站名称",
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
    { colKey: "region", title: "区域", dataIndex: "region" },
    { colKey: "owner", title: "负责人", dataIndex: "owner" },
    { colKey: "bays", title: "仓位/终端数", dataIndex: "bays" },
    {
      colKey: "status",
      title: "状态",
      render: ({ record }) => (
        <CTag color={record.status === "运行中" ? "green" : record.status === "维护中" ? "orange" : "blue"}>
          {String(record.status ?? "")}
        </CTag>
      ),
    },
    {
      colKey: "actions",
      title: "操作",
      render: ({ record }) => (
        <CSpace>
          <CButton size="sm" variant="outline" onClick={() => openEdit(record as StationRow)}>
            编辑
          </CButton>
          <CPopconfirm content="确认归档该场站吗？" onConfirm={() => removeRow(String(record.key ?? ""))}>
            <CButton size="sm" status="danger" variant="outline">
              归档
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
        title="场站资产台账"
        subtitle="FilterForm 组合筛选、批量运维与抽屉编辑"
        showBack={false}
        extra={
          <CSplitButton
            placement="bottom-end"
            onClick={() => openEdit()}
            onSelect={(val) => handleMore(String(val))}
            content={
              <>
                <CMenuOption label="导出筛选 CSV" value="csv" />
                <CMenuOption label="显示列配置" value="cols" />
              </>
            }
          >
            新建场站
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
                重置
              </CButton>
              <CButton status="primary" variant="default" onClick={() => search()}>
                查询
              </CButton>
            </>
          }
        />
      </CCard>

      <CSection
        title={`查询结果 (${filtered.length})`}
        extra={
          <CButton size="sm" disabled={!selected.length} onClick={batchOnline}>
            批量设为运行中 ({selected.length})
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
            empty={<CEmpty description="暂无匹配场站，请清空筛选重试" />}
          />
        </CCard>
      </CSection>

      <CDialog
        open={colMgrOpen}
        title="自定义显示列"
        onOpenChange={setColMgrOpen}
        onConfirm={() => setColMgrOpen(false)}
      >
        <CCheckboxGroup
          aria-label="自定义显示列"
          value={visibleKeys}
          onValueChange={(vals) => setVisibleKeys((vals ?? []).map(String))}
          options={[
            { label: "编号", value: "key", disabled: true },
            { label: "场站名称", value: "name", disabled: true },
            { label: "区域", value: "region" },
            { label: "负责人", value: "owner" },
            { label: "仓位/终端数", value: "bays" },
            { label: "状态", value: "status" },
            { label: "操作", value: "actions", disabled: true },
          ]}
        />
      </CDialog>

      <CDrawer
        open={drawerOpen}
        width={400}
        title={draft.key ? `编辑 ${draft.key}` : "新建场站"}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        beforeClose={({ action }) => (action === "confirm" ? saveRow() : true)}
      >
        <CForm layout="vertical">
          <CFormItem label="场站名称" required>
            <CInput
              aria-label="场站名称"
              value={draft.name}
              placeholder="请输入场站名称"
              onValueChange={(val) => setDraft({ ...draft, name: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="所属区域">
            <CSelect
              aria-label="所属区域"
              value={draft.region}
              options={[
                { label: "华东", value: "华东" },
                { label: "华南", value: "华南" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, region: String(val ?? "华东") })}
            />
          </CFormItem>
          <CFormItem label="负责人">
            <CInput
              aria-label="负责人"
              value={draft.owner}
              onValueChange={(val) => setDraft({ ...draft, owner: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="终端数量">
            <CInputNumber
              aria-label="终端数量"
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
