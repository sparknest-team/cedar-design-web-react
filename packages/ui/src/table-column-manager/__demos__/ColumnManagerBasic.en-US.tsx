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
    title: "Information",
    key: "basic",
    children: [
      {
        dataIndex: "connectorId",
        title: "Connector ID",
        required: true,
        tip: "Required columns",
      },
      {
        dataIndex: "connectorName",
        title: "Connector name",
      },
      {
        dataIndex: "areaCompany",
        title: "Regional company regional company regional company regional company",
        tip: "Regional company description",
      },
    ],
  },
  {
    title: "Device information",
    key: "device",
    children: [
      { dataIndex: "deviceId", title: "Device ID" },
      { dataIndex: "deviceName", title: "Device name" },
      { dataIndex: "lockStatus", title: "Parking lock" },
    ],
  },
  { dataIndex: "workingStatus", title: "Operating status" },
  { dataIndex: "connectStatus", title: "Connection status" },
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
    { dataIndex: "connectorId", title: "Connector ID", width: 100, fixed: "left" },
    { dataIndex: "connectorName", title: "Connector name", width: 120 },
    { dataIndex: "deviceName", title: "Device name", width: 120 },
  ]);

  const applyResult = (result: ColumnManagerResult) => {
    setColumns(result.columns);
    setItems(result.items);
  };

  return (
    <div>
      <CSpace>
        <CButton onClick={() => setOpenDrawer(true)}>Manage columns in drawer</CButton>
        <CButton onClick={() => setOpenDialog(true)}>Manage columns in a dialog</CButton>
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
        title="Manage columns"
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
