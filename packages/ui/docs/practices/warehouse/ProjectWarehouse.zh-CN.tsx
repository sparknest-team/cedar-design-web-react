import { useMemo, useState } from "react";
import { Message, type TableColumnData, type UploadFileItem } from "@cedar-design/ui-react";

interface StockRow {
  sku: string;
  name: string;
  warehouse: string;
  stock: number;
  safe: number;
}

interface TransferRow {
  id: string;
  skuName: string;
  target: string;
  qty: number;
  status: "运输在途" | "已签收";
}

const initialStocks: StockRow[] = [
  { sku: "SP-101", name: "液冷超充枪线总成", warehouse: "上海嘉定中心仓", stock: 18, safe: 10 },
  { sku: "SP-102", name: "换电站激光定位传感器", warehouse: "上海嘉定中心仓", stock: 4, safe: 8 },
  { sku: "SP-103", name: "边缘通讯网关模组 5G", warehouse: "深圳光明区域仓", stock: 26, safe: 12 },
];

const initialTransfers: TransferRow[] = [
  { id: "TR-501", skuName: "液冷超充枪线总成", target: "苏州工业园站", qty: 2, status: "运输在途" },
  { id: "TR-500", skuName: "边缘通讯网关模组 5G", target: "广州天河超充站", qty: 3, status: "已签收" },
];

const initialFiles: UploadFileItem[] = [
  { uid: "f-1", name: "出库质检单-202612.pdf", status: "success", percent: 100 },
];

export default function ProjectWarehouse() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stocks, setStocks] = useState<StockRow[]>(initialStocks);
  const [transfers, setTransfers] = useState<TransferRow[]>(initialTransfers);
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [form, setForm] = useState({ sku: "SP-101", target: "杭州未来科技城站", qty: 2 });

  const totalStock = useMemo(() => stocks.reduce((sum, s) => sum + s.stock, 0), [stocks]);
  const lowStockCount = useMemo(() => stocks.filter((s) => s.stock < s.safe).length, [stocks]);
  const inTransitCount = useMemo(() => transfers.filter((t) => t.status === "运输在途").length, [transfers]);

  function submitTransfer() {
    const item = stocks.find((s) => s.sku === form.sku);
    if (!item || form.qty > item.stock) {
      Message.warning("调拨数量超出当前可用库存");
      return false;
    }
    setStocks((prev) => prev.map((s) => (s.sku === form.sku ? { ...s, stock: s.stock - form.qty } : s)));
    setTransfers((prev) => [
      {
        id: `TR-${501 + prev.length}`,
        skuName: item.name,
        target: form.target,
        qty: form.qty,
        status: "运输在途",
      },
      ...prev,
    ]);
    Message.success("调拨出库单已创建，库存已同步扣减");
    return true;
  }

  function confirmReceive(record: TransferRow) {
    setTransfers((prev) => prev.map((t) => (t.id === record.id ? { ...t, status: "已签收" } : t)));
    Message.success(`${record.id} 已确认签收`);
  }

  const stockColumns: TableColumnData[] = [
    { title: "备件编码", dataIndex: "sku" },
    { title: "备件名称", dataIndex: "name" },
    { title: "所在仓库", dataIndex: "warehouse" },
    {
      title: "当前库存 / 安全水位",
      render: ({ record }) => (
        <CSpace align="center">
          <CTypographyText>
            {Number(record.stock)} / {Number(record.safe)}
          </CTypographyText>
          <CTag color={Number(record.stock) < Number(record.safe) ? "red" : "green"}>
            {Number(record.stock) < Number(record.safe) ? "需补货" : "水位充足"}
          </CTag>
        </CSpace>
      ),
    },
  ];

  const transferColumns: TableColumnData[] = [
    { title: "流转单号", dataIndex: "id" },
    { title: "调拨备件", dataIndex: "skuName" },
    { title: "接收场站", dataIndex: "target" },
    { title: "数量", dataIndex: "qty" },
    {
      title: "状态",
      render: ({ record }) => (
        <CTag color={record.status === "已签收" ? "green" : "brand"}>{String(record.status ?? "")}</CTag>
      ),
    },
    {
      title: "操作",
      render: ({ record }) =>
        record.status !== "已签收" ? (
          <CButton size="sm" variant="outline" onClick={() => confirmReceive(record as TransferRow)}>
            确认签收
          </CButton>
        ) : null,
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="备件仓配与流转台账"
        subtitle="多仓实时库存水位、安全预警与跨站调拨管理"
        showBack={false}
        extra={
          <CButton status="primary" variant="default" onClick={() => setDialogOpen(true)}>
            发起跨站调拨
          </CButton>
        }
      />

      <CGrid cols={{ xs: 1, md: 3 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="在库备件总量 (件)" value={totalStock} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="低库存预警品类" value={lowStockCount} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="在途调拨流转单" value={inTransitCount} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CCard>
        <CTabs defaultValue="stock" tabListAriaLabel="仓配台账">
          <CTabPane name="stock" title="实时库存台账">
            <CTable rowKey="sku" data={stocks} pagination={false} columns={stockColumns} />
          </CTabPane>
          <CTabPane name="transfer" title="调拨流转记录">
            <CTable rowKey="id" data={transfers} pagination={false} columns={transferColumns} />
          </CTabPane>
        </CTabs>
      </CCard>

      <CDialog
        open={dialogOpen}
        title="新建备件调拨单"
        unmountOnClose
        onOpenChange={setDialogOpen}
        beforeClose={({ action }) => (action === "confirm" ? submitTransfer() : true)}
      >
        <CForm layout="vertical">
          <CFormItem label="选择出库备件" required>
            <CSelect
              aria-label="选择出库备件"
              value={form.sku}
              options={stocks.map((s) => ({ label: `${s.name} (余 ${s.stock})`, value: s.sku }))}
              onValueChange={(val) => setForm({ ...form, sku: String(val ?? "SP-101") })}
            />
          </CFormItem>
          <CFormItem label="目标场站" required>
            <CSelect
              aria-label="目标场站"
              value={form.target}
              options={[
                { label: "杭州未来科技城站", value: "杭州未来科技城站" },
                { label: "苏州工业园站", value: "苏州工业园站" },
              ]}
              onValueChange={(val) => setForm({ ...form, target: String(val ?? "杭州未来科技城站") })}
            />
          </CFormItem>
          <CFormItem label="调拨数量" required>
            <CInputNumber
              aria-label="调拨数量"
              value={form.qty}
              min={1}
              max={50}
              onValueChange={(val) => setForm({ ...form, qty: Number(val ?? 1) })}
            />
          </CFormItem>
          <CFormItem label="出库单 / 装箱附件">
            <CUpload value={files} maxFiles={3} onChange={(next) => setFiles(next ?? [])} />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
