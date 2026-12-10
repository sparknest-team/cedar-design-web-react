import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const regions = [{
  value: "east",
  label: "East region",
  children: [
    { value: "port", label: "Port depot" },
    { value: "hub", label: "Central depot" },
  ],
}];

export default function SelectionModes() {
  const [path, setPath] = useState<CascaderModel | null | undefined>();
  const [leaf, setLeaf] = useState<CascaderModel | null | undefined>();
  const [multiple, setMultiple] = useState<CascaderModel | null | undefined>();
  const [strict, setStrict] = useState<CascaderModel | null | undefined>();

  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
    <div>
      <p>Save the full path</p>
      <CCascader editMode="direct" pathMode options={regions}
        aria-label="Save the full path" value={path} onValueChange={setPath} />
      <output aria-label="Save the full path · saved value">{JSON.stringify(path ?? null)}</output>
    </div>
    <div>
      <p>Save the leaf value</p>
      <CCascader editMode="direct" options={regions}
        aria-label="Save the leaf value" value={leaf} onValueChange={setLeaf} />
      <output aria-label="Save the leaf value · saved value">{JSON.stringify(leaf ?? null)}</output>
    </div>
    <div>
      <p>Confirm multiple selections</p>
      <CCascader editMode="click" multiple pathMode needConfirm options={regions}
        aria-label="Confirm multiple selections" value={multiple} onValueChange={setMultiple} />
      <output aria-label="Confirm multiple selections · saved value">{JSON.stringify(multiple ?? null)}</output>
    </div>
    <div>
      <p>Strict selection</p>
      <CCascader editMode="direct" checkStrictly pathMode options={regions}
        aria-label="Strict selection" value={strict} onValueChange={setStrict} />
      <output aria-label="Strict selection · saved value">{JSON.stringify(strict ?? null)}</output>
    </div>
  </div>;
}
