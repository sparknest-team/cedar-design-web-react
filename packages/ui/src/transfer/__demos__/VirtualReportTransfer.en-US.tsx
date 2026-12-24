import { useState } from "react";
import type { TransferTargetItem } from "@cedar-design/ui-react/transfer";

const data = Array.from({ length: 42000 }, (_, index) => ({
  value: index,
  label: `Option ${index}`,
  disabled: index % 5 === 0,
}));

const initialValue: TransferTargetItem[] = Array.from({ length: 50 }, (_, index) => ({ value: index }));

export default function VirtualReportTransfer() {
  const [value, setValue] = useState<TransferTargetItem[] | null>(initialValue);
  return (
    <CTransfer
      value={value}
      onValueChange={setValue}
      data={data}
      virtualScroll
      sourceFilterable
      sourceFilterPlaceholder="Search 42,000 items"
    />
  );
}
