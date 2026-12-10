import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  { value: 0, label: "North depot" },
  { value: "south", label: "South depot" },
];

export default function TreeSelectOwnership() {
  const [value, setValue] = useState<TreeSelection | undefined>("south");
  const [last, setLast] = useState<TreeSelection | undefined>();
  return (
    <CSpace direction="column" size={8} style={{ maxWidth: 360 }}>
      <CTreeSelect
        editMode="direct"
        aria-label="Select a delivery depot"
        data={depots}
        defaultValue={0}
        value={value}
        onValueChange={(next) => {
          setLast(next);
          if (value !== undefined) setValue(next ?? null);
        }}
      />
      <CSpace wrap size={8}>
        <CButton
          size="sm"
          variant="outline"
          onClick={() => {
            setValue(undefined);
            setLast(undefined);
          }}
        >
          Clear and release the controlled selection
        </CButton>
        <CButton size="sm" onClick={() => setValue("south")}>
          Restore the controlled value
        </CButton>
      </CSpace>
      <output>
        {value === undefined ? "Local selection" : "Controlled selection"} · {JSON.stringify(last ?? null)}
      </output>
    </CSpace>
  );
}
