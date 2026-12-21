import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface StockItem {
  key: string;
  name: string;
  depot: string;
  qty: number;
  capacity: number;
  safety: number;
}

const initialStock: StockItem[] = [
  { key: "SKU-600L", name: "600kW Liquid-Cooled Cable Assembly", depot: "Kunshan East Hub", qty: 18, capacity: 30, safety: 10 },
  { key: "SKU-PCS4", name: "215kWh Storage Inverter Module PCS", depot: "Kunshan East Hub", qty: 4, capacity: 20, safety: 6 },
  { key: "SKU-BMS9", name: "Swap Bay Master Controller BMS-V3", depot: "Dongguan South Hub", qty: 26, capacity: 40, safety: 12 },
];

export default function ProjectWarehouse() {
  const [stock, setStock] = useState(initialStock);
  const [keyword, setKeyword] = useState("");
  const [transferTarget, setTransferTarget] = useState<StockItem | null>(null);
  const [transferQty, setTransferQty] = useState(2);
  const [destDepot, setDestDepot] = useState("Hongqiao Station Locker");
  const [transfersToday, setTransfersToday] = useState(5);

  const visible = useMemo(
    () =>
      stock.filter(
        (item) =>
          !keyword.trim() ||
          item.name.toLowerCase().includes(keyword.trim().toLowerCase()) ||
          item.key.toLowerCase().includes(keyword.trim().toLowerCase()),
      ),
    [stock, keyword],
  );

  const lowStockCount = stock.filter((item) => item.qty < item.safety).length;
  const totalUnits = stock.reduce((sum, item) => sum + item.qty, 0);

  const columns: TableColumnData[] = [
    { title: "SKU Code", dataIndex: "key", width: 115 },
    { title: "Asset / Spare Part", dataIndex: "name" },
    { title: "Warehouse", dataIndex: "depot", width: 165 },
    {
      title: "Available / Capacity",
      width: 200,
      render: ({ record }) => (
        <CSpace direction="column" block size="xs">
          <span>
            {record.qty} / {record.capacity} units
          </span>
          <CProgress
            size="sm"
            percent={Math.round((record.qty / record.capacity) * 100)}
            status={record.qty < record.safety ? "warning" : "primary"}
          />
        </CSpace>
      ),
    },
    {
      title: "Stock Health",
      width: 125,
      render: ({ record }) => (
        <CTag color={record.qty < record.safety ? "orange" : "green"}>
          {record.qty < record.safety ? "Low Stock" : "Healthy"}
        </CTag>
      ),
    },
    {
      title: "Actions",
      width: 165,
      render: ({ record }) => (
        <CSpace size="xs">
          <CButton
            size="sm"
            variant="text"
            onClick={() => {
              setStock((prev) =>
                prev.map((s) => (s.key === record.key ? { ...s, qty: Math.min(s.capacity, s.qty + 5) } : s)),
              );
              Message.success(`Restocked +5 units for ${record.key}`);
            }}
          >
            Restock
          </CButton>
          <CButton
            size="sm"
            variant="text"
            disabled={record.qty <= 0}
            onClick={() => {
              setTransferTarget(record as StockItem);
              setTransferQty(Math.min(2, record.qty));
            }}
          >
            Transfer
          </CButton>
        </CSpace>
      ),
    },
  ];

  function confirmTransfer() {
    if (!transferTarget || transferQty <= 0) return;
    setStock((prev) =>
      prev.map((item) =>
        item.key === transferTarget.key ? { ...item, qty: Math.max(0, item.qty - transferQty) } : item,
      ),
    );
    setTransfersToday((c) => c + 1);
    Message.success(`Transferred ${transferQty} units of ${transferTarget.key} to ${destDepot}`);
    setTransferTarget(null);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Warehouse & Spare Asset Flow"
        subtitle="Track safety-stock levels, inbound restocks, and cross-station transfers"
        extra={
          <CSearch
            aria-label="Search SKU"
            value={keyword}
            placeholder="Search SKU code or part name"
            clearable
            onValueChange={(val) => setKeyword(val ?? "")}
          />
        }
      />

      <CGrid cols={{ xs: 1, sm: 3 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="Total Units in Stock" value={totalUnits} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Low-Stock SKUs" value={lowStockCount} />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="Transfers Completed Today" value={transfersToday} />
          </CCard>
        </CGridItem>
      </CGrid>

      <CTable data={visible} columns={columns} pagination={false} />

      <CDrawer
        open={!!transferTarget}
        title={transferTarget ? `Cross-Depot Transfer · ${transferTarget.key}` : "Cross-Depot Transfer"}
        width={420}
        onOpenChange={(open) => !open && setTransferTarget(null)}
        onConfirm={confirmTransfer}
      >
        {transferTarget && (
          <CForm layout="vertical">
            <CFormItem label="Selected Part">
              <CInput value={`${transferTarget.name} (${transferTarget.qty} available)`} disabled />
            </CFormItem>
            <CFormItem label="Destination Locker / Depot" required>
              <CRadioGroup
                aria-label="Destination depot"
                variant="enclosed"
                value={destDepot}
                options={["Hongqiao Station Locker", "Binjiang Forward Depot"]}
                onValueChange={(val) => setDestDepot(String(val))}
              />
            </CFormItem>
            <CFormItem label="Transfer Quantity" required>
              <CInputNumber
                aria-label="Transfer Quantity"
                value={transferQty}
                min={1}
                max={transferTarget.qty}
                onValueChange={(val) => setTransferQty(Number(val ?? 1))}
              />
            </CFormItem>
          </CForm>
        )}
      </CDrawer>
    </CSpace>
  );
}
