import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const locations = [
  { value: "north", label: "北区门店" },
  { value: "south", label: "南区门店" },
];

export default function RowActions() {
  const [location, setLocation] = useState<TreeSelection | undefined>();
  const [showHours, setShowHours] = useState(false);
  return (
    <CSpace direction="column" size={8} style={{ maxWidth: 360 }}>
      <CTreeSelect
        editMode="direct"
        aria-label="选择取货点"
        placeholder="选择取货点"
        data={locations}
        value={location}
        onValueChange={setLocation}
        triggerProps={{ preventFocus: false }}
        renderTreeExtra={(node) =>
          node.value === "north" && (
            <CButton size="xs" variant="text" aria-expanded={showHours} onClick={() => setShowHours((visible) => !visible)}>
              查看营业时间
            </CButton>
          )
        }
      />
      {showHours && <p style={{ margin: 0 }}>北区门店营业时间为 09:00 至 18:00。</p>}
      <output aria-label="已选取货点">{JSON.stringify(location ?? null)}</output>
    </CSpace>
  );
}
