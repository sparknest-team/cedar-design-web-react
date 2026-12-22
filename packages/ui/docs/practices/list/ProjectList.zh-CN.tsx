import { useMemo, useState } from "react";
import { Input, Message, Select, type TableColumnData } from "@cedar-design/ui-react";

interface StationRow {
  key: string;
  name: string;
  region: "华东" | "华南" | "华北";
  owner: string;
  load: number;
  status: "online" | "maintenance";
}

const initialRows: StationRow[] = [
  { key: "ST-101", name: "上海虹桥枢纽超充站", region: "华东", owner: "孟帅", load: 82, status: "online" },
  { key: "ST-102", name: "深圳南山科技园换电站", region: "华南", owner: "林悦", load: 68, status: "online" },
  { key: "ST-103", name: "北京亦庄重卡补能港", region: "华北", owner: "周凯", load: 35, status: "maintenance" },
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
    { title: "场站编号", dataIndex: "key", width: 110 },
    {
      title: "场站名称",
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
    { title: "所属大区", dataIndex: "region", width: 100 },
    { title: "负责人", dataIndex: "owner", width: 100 },
    {
      title: "实时负载",
      dataIndex: "load",
      width: 150,
      render: ({ record }) => <CProgress percent={record.load} size="sm" />,
    },
    {
      title: "运行状态",
      dataIndex: "status",
      width: 110,
      render: ({ record }) => (
        <CTag color={record.status === "online" ? "green" : "orange"}>
          {record.status === "online" ? "在网运行" : "维护锁止"}
        </CTag>
      ),
    },
    {
      title: "操作",
      width: 150,
      render: ({ record }) => (
        <CSpace size="xs">
          <CButton size="sm" variant="text" onClick={() => setEditing({ ...(record as StationRow) })}>
            编辑
          </CButton>
          <CPopconfirm
            content="确认归档该场站记录？"
            onConfirm={() => {
              setRows((prev) => prev.filter((item) => item.key !== record.key));
              Message.success(`已归档 ${record.name}`);
            }}
          >
            <CButton size="sm" variant="text" status="danger">
              归档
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
    Message.success("场站台账已保存");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="场站资产查询列表"
        subtitle="支持多维检索、原位抽屉编辑与归档二次确认"
        extra={
          <CButton
            status="primary"
            variant="default"
            onClick={() =>
              setEditing({
                key: `ST-${104 + rows.length}`,
                name: "",
                region: "华东",
                owner: "孟帅",
                load: 50,
                status: "online",
              })
            }
          >
            新建场站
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
            { field: "keyword", label: "关键词", component: Input, props: { placeholder: "输入场站名称或编号", clearable: true } },
            {
              field: "region",
              label: "大区",
              component: Select,
              props: {
                placeholder: "全部大区",
                clearable: true,
                options: [
                  { label: "华东", value: "华东" },
                  { label: "华南", value: "华南" },
                  { label: "华北", value: "华北" },
                ],
              },
            },
            {
              field: "status",
              label: "状态",
              component: Select,
              props: {
                placeholder: "全部状态",
                clearable: true,
                options: [
                  { label: "在网运行", value: "online" },
                  { label: "维护锁止", value: "maintenance" },
                ],
              },
            },
          ]}
          actions={
            <CButton variant="outline" onClick={() => setFilters({})}>
              重置筛选
            </CButton>
          }
        />
      </CCard>

      <CTable
        data={filteredRows}
        columns={columns}
        pagination={false}
        empty={
          <CEmpty description="当前筛选条件下无匹配场站">
            <CButton size="sm" variant="outline" onClick={() => setFilters({})}>
              清空筛选条件
            </CButton>
          </CEmpty>
        }
      />

      <CDrawer
        open={!!editing}
        title={editing ? `编辑场站 · ${editing.key}` : "编辑场站"}
        width={420}
        onOpenChange={(open) => !open && setEditing(null)}
        onConfirm={saveEdit}
      >
        {editing && (
          <CForm layout="vertical">
            <CFormItem label="场站名称" required>
              <CInput
                aria-label="场站名称"
                value={editing.name}
                placeholder="请输入场站名称"
                onValueChange={(val) => setEditing({ ...editing, name: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="负责人">
              <CInput
                aria-label="负责人"
                value={editing.owner}
                onValueChange={(val) => setEditing({ ...editing, owner: val ?? "" })}
              />
            </CFormItem>
            <CFormItem label="运行状态">
              <CRadioGroup
                aria-label="抽屉运行状态"
                variant="enclosed"
                value={editing.status}
                options={[
                  { label: "在网运行", value: "online" },
                  { label: "维护锁止", value: "maintenance" },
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
