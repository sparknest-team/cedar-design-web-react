import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  { value: 0, label: "北区站点" },
  { value: "south", label: "南区站点" },
];

export default function TreeSelectOwnership() {
  const [value, setValue] = useState<TreeSelection | undefined>("south");
  const [last, setLast] = useState<TreeSelection | undefined>();
  return (
    <CSpace direction="column" size={8} style={{ maxWidth: 360 }}>
      <CTreeSelect
        editMode="direct"
        aria-label="选择配送站点"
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
          清空并释放受控选择
        </CButton>
        <CButton size="sm" onClick={() => setValue("south")}>
          恢复受控值
        </CButton>
      </CSpace>
      <output>
        {value === undefined ? "本地选择" : "受控选择"} · {JSON.stringify(last ?? null)}
      </output>
    </CSpace>
  );
}
