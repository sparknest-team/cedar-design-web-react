import { useEffect, useState } from "react";
import {
  useTableColumnManager,
  type ColumnDefinitions,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const storageKey = "cedar-demo-table-columns-react-en-US";
const defaultColumns: ManagedTableColumn[] = [
  {
    dataIndex: "connectorId",
    title: "Connector ID",
    width: 100,
    fixed: "left",
    manager: { required: true },
  },
  { dataIndex: "connectorName", title: "Connector name", width: 120 },
  {
    dataIndex: "deviceName",
    title: "Device name",
    width: 140,
    manager: { required: true },
  },
];

const columnDefinitions: ColumnDefinitions = [
  {
    title: "Connector details",
    key: "connectorBasicInfo",
    children: [
      {
        dataIndex: "connectorId",
        title: "Connector ID",
        tip: "Required columns",
      },
      { dataIndex: "connectorName", title: "Connector name" },
      { dataIndex: "connectorNo", title: "Connector ID" },
      { dataIndex: "workingStatus", title: "Operating status" },
      { dataIndex: "connectStatus", title: "Connection status" },
      { dataIndex: "parkNo", title: "Parking space" },
    ],
  },
  {
    title: "Charger details",
    key: "chargerBasicInfo",
    children: [
      { dataIndex: "deviceId", title: "Device ID" },
      {
        dataIndex: "deviceName",
        title: "Device name",
        tip: "Required rule from defaultColumns",
      },
      { dataIndex: "lockStatus", title: "Parking lock" },
      { dataIndex: "ratedVoltage", title: "Rated voltage" },
    ],
  },
  {
    title: "Other information",
    key: "other",
    children: [
      { dataIndex: "batteryStatus", title: "Battery status" },
      { dataIndex: "temperature", title: "Temperature" },
      { dataIndex: "current", title: "Current" },
      { dataIndex: "power", title: "Power" },
      { dataIndex: "action", title: "Action" },
    ],
  },
];

const data = [
  {
    connectorId: "1",
    connectorName: "Jane Doe",
    connectorNo: "001",
    workingStatus: "Normal",
    connectStatus: "Connecting",
    parkNo: "A1",
    deviceId: "D001",
    deviceName: "Device A",
    lockStatus: "Unlock",
    ratedVoltage: "220V",
    batteryStatus: "Good",
    temperature: "36",
    current: "10A",
    power: "2kW",
    action: "Details",
  },
];

export default function SaveOrderColumns() {
  const { columns, state, restore, managerProps, open, resetToDefault } =
    useTableColumnManager({
      defaultColumns,
      columnDefinitions,
      columnDefaults: { width: 110, ellipsis: true },
      createColumn: (definition) => ({
        dataIndex: definition.dataIndex,
        title: definition.title,
        ...(definition.dataIndex === "action"
          ? { width: 100, fixed: "right" }
          : {}),
      }),
    });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) await restore(JSON.parse(saved));
      } catch {
        // A fresh layout can still be used when storage is unavailable.
      } finally {
        if (active) setReady(true);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [restore]);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
      } catch {
        /* Storage can be disabled in an embedded preview. */
      }
    }
  }, [ready, state]);
  function resetColumns() {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    resetToDefault();
  }
  return (
    <>
      <CSpace wrap size="12px" justify="flex-end" style={{ marginBottom: 8 }}>
        <CLink onClick={() => open()}>Manage columns</CLink>
        <CLink onClick={resetColumns}>Reset columns</CLink>
      </CSpace>
      <CTable
        columns={columns}
        data={data}
        rowKey="connectorId"
        pagination={false}
        size="xs"
      />
      <CTableColumnManager {...managerProps} />
    </>
  );
}
