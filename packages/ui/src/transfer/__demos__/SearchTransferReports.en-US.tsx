import { useState } from "react";
import type { TransferTargetItem } from "@cedar-design/ui-react/transfer";

const data = Array.from({ length: 8 }, (_, index) => ({
  value: `option${index + 1}`,
  label: index === 2 ? "Required fields" : `Option ${index + 1}`,
  required: index === 2,
}));

export default function SearchTransferReports() {
  const [value, setValue] = useState<TransferTargetItem[] | null>([
    { value: "option1" },
    { value: "option3" },
    { value: "option5" },
  ]);

  return (
    <>
      <CTransfer
        sourceFilterable
        targetFilterable
        data={data}
        value={value}
        onValueChange={setValue}
        targetDraggable
        sourceFilterPlaceholder="Search available options"
        targetFilterPlaceholder="Search selected options"
      />
      <p role="status">Current order: {(value ?? []).map((item) => item.value).join(" → ")}</p>
      <p>Search selected items Option before dragging. Hidden required fields remain in the complete list.</p>
    </>
  );
}
