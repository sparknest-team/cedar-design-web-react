import { useRef, useState } from "react";
import type {
  ColumnDefinition,
  ColumnDefinitions,
  ColumnManagerItem,
  ColumnManagerResult,
  TableColumnManagerInstance,
} from "@cedar-design/ui-react/table-column-manager";

type TableColumn = ColumnManagerResult["columns"][number];

const columnDefinitions: ColumnDefinitions = [
  {
    title: "基本信息",
    key: "basic",
    children: [
      {
        dataIndex: "connectorId",
        title: "枪ID",
        required: true,
        tip: "必选列",
      },
      {
        dataIndex: "connectorName",
        title: "枪名称",
      },
      {
        dataIndex: "areaCompany",
        title: "区域公司区域公司区域公司区域公司区域公司区域公司",
        tip: "区域公司说明",
      },
    ],
  },
  {
    title: "设备信息",
    key: "device",
    children: [
      { dataIndex: "deviceId", title: "设备ID" },
      { dataIndex: "deviceName", title: "设备名称" },
      { dataIndex: "lockStatus", title: "地锁" },
    ],
  },
  { dataIndex: "workingStatus", title: "工作状态" },
  { dataIndex: "connectStatus", title: "连接状态" },
];

const fallbackItem = (dataIndex: string): ColumnDefinition => ({
  dataIndex,
  title: dataIndex,
});

export default function ColumnManagerBasic() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const dialogManagerRef = useRef<TableColumnManagerInstance>(null);

  const [items, setItems] = useState<ColumnManagerItem[]>([
    { dataIndex: "connectorId", fixed: "left" },
    { dataIndex: "connectorName" },
    { dataIndex: "deviceName" },
  ]);

  const [columns, setColumns] = useState<TableColumn[]>([
    { dataIndex: "connectorId", title: "枪ID", width: 100, fixed: "left" },
    { dataIndex: "connectorName", title: "枪名称", width: 120 },
    { dataIndex: "deviceName", title: "设备名称", width: 120 },
  ]);

  const applyResult = (result: ColumnManagerResult) => {
    setColumns(result.columns);
    setItems(result.items);
  };

  return (
    <div>
      <CSpace>
        <CButton onClick={() => setOpenDrawer(true)}>抽屉中管理列</CButton>
        <CButton onClick={() => setOpenDialog(true)}>弹窗中管理列</CButton>
      </CSpace>

      <CTableColumnManager
        open={openDrawer}
        onOpenChange={setOpenDrawer}
        value={items}
        onValueChange={setItems}
        columns={columns}
        options={columnDefinitions}
        fallbackItem={fallbackItem}
        onConfirm={result => {
          applyResult(result);
          setOpenDrawer(false);
        }}
      />

      <CDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        title="列管理"
        width={720}
        flush
        unmountOnClose
        onConfirm={() => {
          const result = dialogManagerRef.current?.getResult();
          if (result) applyResult(result);
        }}
      >
        <div style={{ height: 480 }}>
          <CTableColumnManager
            ref={dialogManagerRef}
            inline
            value={items}
            onValueChange={setItems}
            columns={columns}
            options={columnDefinitions}
          />
        </div>
      </CDialog>

      <pre style={{ marginTop: 16, fontSize: 12 }}>
        {`items: ${JSON.stringify(items, null, 2)}\ncolumns: ${columns.map(c => c.dataIndex).join(", ")}`}
      </pre>
    </div>
  );
}
