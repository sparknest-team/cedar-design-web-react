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
  { key: "SKU-600L", name: "600kW 液冷超充枪线总成", depot: "昆山华东中心仓", qty: 18, capacity: 30, safety: 10 },
  { key: "SKU-PCS4", name: "215kWh 储能变流模块 PCS", depot: "昆山华东中心仓", qty: 4, capacity: 20, safety: 6 },
  { key: "SKU-BMS9", name: "换电仓主控采集板 BMS-V3", depot: "东莞华南区域仓", qty: 26, capacity: 40, safety: 12 },
];

export default function ProjectWarehouse() {
  const [stock, setStock] = useState(initialStock);
  const [keyword, setKeyword] = useState("");
  const [transferTarget, setTransferTarget] = useState<StockItem | null>(null);
  const [transferQty, setTransferQty] = useState(2);
  const [destDepot, setDestDepot] = useState("上海虹桥场站备件柜");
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
    { title: "物料编码", dataIndex: "key", width: 115 },
    { title: "备件/资产名称", dataIndex: "name" },
    { title: "所在仓库", dataIndex: "depot", width: 150 },
    {
      title: "可用库存 / 库容水位",
      width: 200,
      render: ({ record }) => (
        <CSpace direction="column" block size="xs">
          <span>
            {record.qty} / {record.capacity} 件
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
      title: "库存状态",
      width: 115,
      render: ({ record }) => (
        <CTag color={record.qty < record.safety ? "orange" : "green"}>
          {record.qty < record.safety ? "低水位预警" : "库存充足"}
        </CTag>
      ),
    },
    {
      title: "操作",
      width: 150,
      render: ({ record }) => (
        <CSpace size="xs">
          <CButton
            size="sm"
            variant="text"
            onClick={() => {
              setStock((prev) =>
                prev.map((s) => (s.key === record.key ? { ...s, qty: Math.min(s.capacity, s.qty + 5) } : s)),
              );
              Message.success(`${record.key} 已验收入库 +5 件`);
            }}
          >
            补货入库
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
            跨仓调拨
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
    Message.success(`已向「${destDepot}」调拨 ${transferQty} 件 ${transferTarget.name}`);
    setTransferTarget(null);
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="仓配与备件资产流转"
        subtitle="实时掌控安全库存水位、快捷验收入库与跨场站调拨"
        extra={
          <CSearch
            aria-label="搜索物料"
            value={keyword}
            placeholder="搜索物料编码或备件名称"
            clearable
            onValueChange={(val) => setKeyword(val ?? "")}
          />
        }
      />

      <CGrid cols={{ xs: 1, sm: 3 }} colGap={16} rowGap={16}>
        <CGridItem>
          <CCard>
            <CStatistic title="在库备件总件数" value={totalUnits} suffix="件" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="低于安全库存 SKU" value={lowStockCount} suffix="项" />
          </CCard>
        </CGridItem>
        <CGridItem>
          <CCard>
            <CStatistic title="今日已完成调拨单" value={transfersToday} suffix="单" />
          </CCard>
        </CGridItem>
      </CGrid>

      <CTable data={visible} columns={columns} pagination={false} />

      <CDrawer
        open={!!transferTarget}
        title={transferTarget ? `跨仓调拨 · ${transferTarget.key}` : "跨仓调拨"}
        width={420}
        onOpenChange={(open) => !open && setTransferTarget(null)}
        onConfirm={confirmTransfer}
      >
        {transferTarget && (
          <CForm layout="vertical">
            <CFormItem label="调拨备件">
              <CInput value={`${transferTarget.name} (当前可用 ${transferTarget.qty} 件)`} disabled />
            </CFormItem>
            <CFormItem label="调入目标场站/仓库" required>
              <CRadioGroup
                aria-label="调入目标仓库"
                variant="enclosed"
                value={destDepot}
                options={["上海虹桥场站备件柜", "杭州滨江运维前置仓"]}
                onValueChange={(val) => setDestDepot(String(val))}
              />
            </CFormItem>
            <CFormItem label="调拨出库数量" required>
              <CInputNumber
                aria-label="调拨出库数量"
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
