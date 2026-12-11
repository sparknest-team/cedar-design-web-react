import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const initialOptions = Array.from({ length: 80 }, (_, value) => ({
  value,
  label: `仓库 ${value + 1}`,
}));
const virtualListProps = { height: 160, estimatedSize: 32, buffer: 2 };

export default function TreeSelectVirtualPosition() {
  const [open, setOpen] = useState(false);
  const [virtual, setVirtual] = useState(true);
  const [value, setValue] = useState<TreeSelection>(58);
  const [options, setOptions] = useState(initialOptions);

  function moveSelection() {
    setOptions((previous) => {
      const selected = previous.find((option) => option.value === value);
      return selected ? [...previous.filter((option) => option !== selected), selected] : previous;
    });
  }

  return (
    <CSpace direction="column" size={12} aria-label="虚拟树选项定位">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => setOpen((current) => !current)}>
          {open ? "关闭候选" : "打开候选"}
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => setVirtual((current) => !current)}>
          {virtual ? "关闭虚拟滚动" : "启用虚拟滚动"}
        </CButton>
        <CButton size="sm" variant="outline" onClick={moveSelection}>
          将选中项移到末尾
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => setOptions((current) => [...current])}>
          按原顺序刷新
        </CButton>
      </CSpace>
      <CTreeSelect
        aria-label="选择仓库"
        editMode="direct"
        value={value}
        data={options}
        open={open}
        onOpenChange={setOpen}
        onValueChange={(next) => setValue(next ?? null)}
        triggerProps={{ unmountOnClose: false, clickOutsideToClose: false, autoFitPosition: false }}
        treeProps={virtual ? { virtualListProps } : undefined}
      />
    </CSpace>
  );
}
