import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const data = [
  { value: "harbor", label: "Harbor" },
  { value: "reserved", label: "Reserved depot", disabled: true },
];

export default function ProtectedDraftClear() {
  const [saved, setSaved] = useState<TreeSelection | undefined>(["harbor", "reserved"]);
  return (
    <CSpace direction="column" size={12}>
      <CTreeSelect editMode="click" multiple needConfirm aria-label="Pickup depots" data={data} value={saved} onValueChange={setSaved} />
      <p style={{ margin: 0 }}>
        Saved depots <output aria-label="Saved depots">{JSON.stringify(saved)}</output>
      </p>
    </CSpace>
  );
}
