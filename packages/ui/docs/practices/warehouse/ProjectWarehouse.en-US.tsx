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
  status: "In transit" | "Received";
}

const initialStocks: StockRow[] = [
  { sku: "SP-101", name: "Liquid-Cooled Cable Assembly", warehouse: "Jiading Central", stock: 18, safe: 10 },
  { sku: "SP-102", name: "Laser Alignment Sensor", warehouse: "Jiading Central", stock: 4, safe: 8 },
  { sku: "SP-103", name: "5G Edge Gateway Module", warehouse: "Shenzhen Regional", stock: 26, safe: 12 },
];

const initialTransfers: TransferRow[] = [
  { id: "TR-501", skuName: "Liquid-Cooled Cable Assembly", target: "Suzhou Park Hub", qty: 2, status: "In transit" },
  { id: "TR-500", skuName: "5G Edge Gateway Module", target: "Guangzhou Hub", qty: 3, status: "Received" },
];

const initialFiles: UploadFileItem[] = [
  { uid: "f-1", name: "packing-inspection.pdf", status: "success", percent: 100 },
];

export default function ProjectWarehouse() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stocks, setStocks] = useState<StockRow[]>(initialStocks);
  const [transfers, setTransfers] = useState<TransferRow[]>(initialTransfers);
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [form, setForm] = useState({ sku: "SP-101", target: "Hangzhou Tech Hub", qty: 2 });

  const totalStock = useMemo(() => stocks.reduce((s, i) => s + i.stock, 0), [stocks]);
  const lowStock = useMemo(() => stocks.filter((i) => i.stock < i.safe).length, [stocks]);
  const inTransit = useMemo(() => transfers.filter((t) => t.status === "In transit").length, [transfers]);

  function submitTransfer() {
    const item = stocks.find((s) => s.sku === form.sku);
    if (!item || form.qty > item.stock) {
      Message.warning("Transfer quantity exceeds available stock");
      return false;
    }
    setStocks((prev) => prev.map((s) => (s.sku === form.sku ? { ...s, stock: s.stock - form.qty } : s)));
    setTransfers((prev) => [
      {
        id: `TR-${501 + prev.length}`,
        skuName: item.name,
        target: form.target,
        qty: form.qty,
        status: "In transit",
      },
      ...prev,
    ]);
    Message.success("Transfer order created");
    return true;
  }

  function confirmReceive(record: TransferRow) {
    setTransfers((prev) => prev.map((t) => (t.id === record.id ? { ...t, status: "Received" } : t)));
    Message.success(`${record.id} receipt confirmed`);
  }

  const stockColumns: TableColumnData[] = [
    { title: "SKU", dataIndex: "sku" },
    { title: "Part Name", dataIndex: "name" },
    { title: "Warehouse", dataIndex: "warehouse" },
    {
      title: "Stock / Safety",
      render: ({ record }) => (
        <CSpace align="center">
          <CTypographyText>
            {Number(record.stock)} / {Number(record.safe)}
          </CTypographyText>
          <CTag color={Number(record.stock) < Number(record.safe) ? "red" : "green"}>
            {Number(record.stock) < Number(record.safe) ? "Reorder" : "Healthy"}
          </CTag>
        </CSpace>
      ),
    },
  ];

  const transferColumns: TableColumnData[] = [
    { title: "Order ID", dataIndex: "id" },
    { title: "Part", dataIndex: "skuName" },
    { title: "Destination", dataIndex: "target" },
    { title: "Qty", dataIndex: "qty" },
    {
      title: "Status",
      render: ({ record }) => (
        <CTag color={record.status === "Received" ? "green" : "brand"}>{String(record.status ?? "")}</CTag>
      ),
    },
    {
      title: "Action",
      render: ({ record }) =>
        record.status !== "Received" ? (
          <CButton size="sm" variant="outline" onClick={() => confirmReceive(record as TransferRow)}>
            Confirm Receipt
          </CButton>
        ) : null,
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Warehouse & Asset Flow"
        subtitle="Safety stock alerts, outbound transfers, and receipt tracking"
        showBack={false}
        extra={
          <CButton status="primary" variant="default" onClick={() => setDialogOpen(true)}>
            New Transfer
          </CButton>
        }
      />

      <CGrid cols={{ xs: 1, md: 3 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="Total Units in Stock" value={totalStock} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Low-Stock SKUs" value={lowStock} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="In-Transit Orders" value={inTransit} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CCard>
        <CTabs defaultValue="stock" tabListAriaLabel="Warehouse ledgers">
          <CTabPane name="stock" title="Stock Ledger">
            <CTable rowKey="sku" data={stocks} pagination={false} columns={stockColumns} />
          </CTabPane>
          <CTabPane name="transfer" title="Transfer Orders">
            <CTable rowKey="id" data={transfers} pagination={false} columns={transferColumns} />
          </CTabPane>
        </CTabs>
      </CCard>

      <CDialog
        open={dialogOpen}
        title="Create Transfer Order"
        unmountOnClose
        onOpenChange={setDialogOpen}
        beforeClose={({ action }) => (action === "confirm" ? submitTransfer() : true)}
      >
        <CForm layout="vertical">
          <CFormItem label="Spare Part" required>
            <CSelect
              aria-label="Spare Part"
              value={form.sku}
              options={stocks.map((s) => ({ label: `${s.name} (${s.stock} left)`, value: s.sku }))}
              onValueChange={(val) => setForm({ ...form, sku: String(val ?? "SP-101") })}
            />
          </CFormItem>
          <CFormItem label="Destination Hub" required>
            <CSelect
              aria-label="Destination Hub"
              value={form.target}
              options={[
                { label: "Hangzhou Tech Hub", value: "Hangzhou Tech Hub" },
                { label: "Suzhou Park Hub", value: "Suzhou Park Hub" },
              ]}
              onValueChange={(val) => setForm({ ...form, target: String(val ?? "Hangzhou Tech Hub") })}
            />
          </CFormItem>
          <CFormItem label="Quantity" required>
            <CInputNumber
              aria-label="Quantity"
              value={form.qty}
              min={1}
              max={50}
              onValueChange={(val) => setForm({ ...form, qty: Number(val ?? 1) })}
            />
          </CFormItem>
          <CFormItem label="Packing Attachment">
            <CUpload value={files} maxFiles={3} onChange={(next) => setFiles(next ?? [])} />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
