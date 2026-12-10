import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const locations = [
  { value: "north", label: "North shop" },
  { value: "south", label: "South shop" },
];

export default function RowActions() {
  const [location, setLocation] = useState<TreeSelection | undefined>();
  const [showHours, setShowHours] = useState(false);
  return (
    <CSpace direction="column" size={8} style={{ maxWidth: 360 }}>
      <CTreeSelect
        editMode="direct"
        aria-label="Choose a pickup location"
        placeholder="Choose a pickup location"
        data={locations}
        value={location}
        onValueChange={setLocation}
        triggerProps={{ preventFocus: false }}
        renderTreeExtra={(node) =>
          node.value === "north" && (
            <CButton size="xs" variant="text" aria-expanded={showHours} onClick={() => setShowHours((visible) => !visible)}>
              View hours
            </CButton>
          )
        }
      />
      {showHours && <p style={{ margin: 0 }}>The North shop is open from 09:00 to 18:00.</p>}
      <output aria-label="Selected pickup location">{JSON.stringify(location ?? null)}</output>
    </CSpace>
  );
}
