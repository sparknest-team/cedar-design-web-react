import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const routes = [
  { value: "north", label: "North district" },
  { value: "south", label: "South district" },
];

export default function PickupRouteDraft() {
  const [attempts, setAttempts] = useState(0);
  const [savedPaths, setSavedPaths] = useState<CascaderModel | null | undefined>([["north"]]);
  return (
    <section>
      <CCascader editMode="click" multiple pathMode needConfirm={false} aria-label="Pickup routes"
        options={routes} value={savedPaths} onValueChange={setSavedPaths}
        beforeCommit={() => {
          setAttempts(count => count + 1);
          return attempts > 0;
        }} />
      <p>Save attempts <output aria-label="Save attempts">{attempts}</output></p>
      <p>Saved paths <output aria-label="Saved paths">{JSON.stringify(savedPaths)}</output></p>
    </section>
  );
}
