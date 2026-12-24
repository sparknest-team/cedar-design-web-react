import { useState } from "react";
import type { TransferTargetItem } from "@cedar-design/ui-react/transfer";

const data = Array.from({ length: 8 }, (_, index) => ({
  value: `option${index + 1}`,
  label: index === 2 ? "必选字段" : `Option ${index + 1}`,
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
        sourceFilterPlaceholder="搜索待选项"
        targetFilterPlaceholder="搜索已选项"
      />
      <p role="status">当前顺序：{(value ?? []).map((item) => item.value).join(" → ")}</p>
      <p>在已选项搜索 Option 后拖拽，隐藏的必选字段仍保留在完整列表中。</p>
    </>
  );
}
