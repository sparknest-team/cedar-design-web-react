import { useEffect, useState } from "react";
import {
  useTableColumnManager,
  type ColumnDefinitions,
  type ManagedTableColumn,
} from "@cedar-design/ui-react/table-column-manager";

const storageKey = "cedar-demo-table-columns-react-zh-CN";
const defaultColumns: ManagedTableColumn[] = [
  {
    dataIndex: "connectorId",
    title: "枪ID",
    width: 100,
    fixed: "left",
    manager: { required: true },
  },
  { dataIndex: "connectorName", title: "枪名称", width: 120 },
  {
    dataIndex: "deviceName",
    title: "设备名称",
    width: 140,
    manager: { required: true },
  },
];

const columnDefinitions: ColumnDefinitions = [
  {
    title: "枪基本信息",
    key: "connectorBasicInfo",
    children: [
      {
        dataIndex: "connectorId",
        title: "枪ID",
        tip: "必选列",
      },
      { dataIndex: "connectorName", title: "枪名称" },
      { dataIndex: "connectorNo", title: "枪序号" },
      { dataIndex: "workingStatus", title: "工作状态" },
      { dataIndex: "connectStatus", title: "连接状态" },
      { dataIndex: "parkNo", title: "停车位" },
    ],
  },
  {
    title: "桩基本信息",
    key: "chargerBasicInfo",
    children: [
      { dataIndex: "deviceId", title: "设备ID" },
      {
        dataIndex: "deviceName",
        title: "设备名称",
        tip: "必选规则来自 defaultColumns",
      },
      { dataIndex: "lockStatus", title: "地锁" },
      { dataIndex: "ratedVoltage", title: "额定电压" },
    ],
  },
  {
    title: "其他信息",
    key: "other",
    children: [
      { dataIndex: "batteryStatus", title: "电池状态" },
      { dataIndex: "temperature", title: "温度" },
      { dataIndex: "current", title: "电流" },
      { dataIndex: "power", title: "功率" },
      { dataIndex: "action", title: "操作" },
    ],
  },
];

const data = [
  {
    connectorId: "1",
    connectorName: "Jane Doe",
    connectorNo: "001",
    workingStatus: "正常",
    connectStatus: "连接中",
    parkNo: "A1",
    deviceId: "D001",
    deviceName: "Device A",
    lockStatus: "解锁",
    ratedVoltage: "220V",
    batteryStatus: "良好",
    temperature: "36",
    current: "10A",
    power: "2kW",
    action: "详情",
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
        <CLink onClick={() => open()}>列管理</CLink>
        <CLink onClick={resetColumns}>重置列</CLink>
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
