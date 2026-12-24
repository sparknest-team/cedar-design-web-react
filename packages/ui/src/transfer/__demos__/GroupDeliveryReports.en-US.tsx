import { useState } from "react";
import type { TransferItem, TransferTargetItem } from "@cedar-design/ui-react/transfer";

const data: TransferItem[] = [
  { value: "gunId", label: "Connector ID", group: "Information", disabled: true, tip: "Required system field" },
  { value: "gunName", label: "Connector name", group: "Information" },
  { value: "company", label: "Regional company regional company", group: "Information", tip: "Regional company" },
  { value: "deviceId", label: "Device ID", group: "Device information" },
  { value: "deviceName", label: "Device name", group: "Device information" },
  { value: "lock", label: "Parking lock", group: "Device information" },
  { value: "workStatus", label: "Operating status", group: "Device information" },
  { value: "connectStatus", label: "Connection status", group: "Device information" },
];

const targetActions = [{ key: "custom", label: "Custom dialog" }];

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
          sourceFilterPlaceholder="Enter a search term"
          onTargetAction={handleTargetAction}
        />
      </div>
      <CDialog open={customVisible} onOpenChange={setCustomVisible} title="Custom action" width={420}>
        Current action: {activeLabel}
      </CDialog>
    </>
  );
}
