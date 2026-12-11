import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const initialOptions = Array.from({ length: 80 }, (_, value) => ({
  value,
  label: `Depot ${value + 1}`,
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
    <CSpace direction="column" size={12} aria-label="Virtual tree option positioning">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => setOpen((current) => !current)}>
          {open ? "Close options" : "Open options"}
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => setVirtual((current) => !current)}>
          {virtual ? "Disable virtualization" : "Enable virtualization"}
        </CButton>
        <CButton size="sm" variant="outline" onClick={moveSelection}>
          Move selection to end
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => setOptions((current) => [...current])}>
          Refresh with the same order
        </CButton>
      </CSpace>
      <CTreeSelect
        aria-label="Select a depot"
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
