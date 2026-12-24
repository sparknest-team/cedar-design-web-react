import { useState } from "react";
import type { TransferItem, TransferTargetItem } from "@cedar-design/ui-react/transfer";

const data: TransferItem[] = [
  { value: "gunId", label: "枪ID", group: "基本信息", disabled: true, tip: "系统必选字段" },
  { value: "gunName", label: "枪名称", group: "基本信息" },
  { value: "company", label: "区域公司区域公司区域公司", group: "基本信息", tip: "所属区域公司" },
  { value: "deviceId", label: "设备ID", group: "设备信息" },
  { value: "deviceName", label: "设备名称", group: "设备信息" },
  { value: "lock", label: "地锁", group: "设备信息" },
  { value: "workStatus", label: "工作状态", group: "设备信息" },
  { value: "connectStatus", label: "连接状态", group: "设备信息" },
];

const targetActions = [{ key: "custom", label: "自定义弹窗" }];

export default function GroupDeliveryReports() {
  const [value, setValue] = useState<TransferTargetItem[] | null>([
    { value: "gunId" },
    { value: "gunName" },
    { value: "deviceName" },
  ]);
  const [customVisible, setCustomVisible] = useState(false);
  const [activeLabel, setActiveLabel] = useState("");

  function handleTargetAction(_key: string, item: TransferItem) {
    setActiveLabel(item.label ?? String(item.value));
    setCustomVisible(true);
  }

  return (
    <>
      <div style={{ height: 520 }}>
        <CTransfer
          value={value}
          onValueChange={setValue}
          data={data}
          targetActions={targetActions}
          sourceFilterable
          targetDraggable
          targetOperation="menu"
          sourceFilterPlaceholder="请输入关键词搜索"
          onTargetAction={handleTargetAction}
        />
      </div>
      <CDialog open={customVisible} onOpenChange={setCustomVisible} title="自定义操作" width={420}>
        当前操作项：{activeLabel}
      </CDialog>
    </>
  );
}
