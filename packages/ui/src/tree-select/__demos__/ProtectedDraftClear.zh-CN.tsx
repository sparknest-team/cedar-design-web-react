import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const data = [
  { value: "harbor", label: "港口" },
  { value: "reserved", label: "保留站点", disabled: true },
];

export default function ProtectedDraftClear() {
  const [saved, setSaved] = useState<TreeSelection | undefined>(["harbor", "reserved"]);
  return (
    <CSpace direction="column" size={12}>
      <CTreeSelect editMode="click" multiple needConfirm aria-label="取件站点" data={data} value={saved} onValueChange={setSaved} />
      <p style={{ margin: 0 }}>
        已保存站点 <output aria-label="已保存站点">{JSON.stringify(saved)}</output>
      </p>
    </CSpace>
  );
}
