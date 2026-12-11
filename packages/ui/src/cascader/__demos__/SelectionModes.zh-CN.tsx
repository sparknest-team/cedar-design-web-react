import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const regions = [{
  value: "east",
  label: "东区",
  children: [
    { value: "port", label: "港口站" },
    { value: "hub", label: "中心站" },
  ],
}];

export default function SelectionModes() {
  const [path, setPath] = useState<CascaderModel | null | undefined>();
  const [leaf, setLeaf] = useState<CascaderModel | null | undefined>();
  const [multiple, setMultiple] = useState<CascaderModel | null | undefined>();
  const [strict, setStrict] = useState<CascaderModel | null | undefined>();

  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 16 }}>
    <div>
      <p>保存完整路径</p>
      <CCascader editMode="direct" pathMode options={regions}
        aria-label="保存完整路径" value={path} onValueChange={setPath} />
      <output aria-label="保存完整路径 · 已保存值">{JSON.stringify(path ?? null)}</output>
    </div>
    <div>
      <p>只保存末级值</p>
      <CCascader editMode="direct" options={regions}
        aria-label="只保存末级值" value={leaf} onValueChange={setLeaf} />
      <output aria-label="只保存末级值 · 已保存值">{JSON.stringify(leaf ?? null)}</output>
    </div>
    <div>
      <p>多选并确认</p>
      <CCascader editMode="click" multiple pathMode needConfirm options={regions}
        aria-label="多选并确认" value={multiple} onValueChange={setMultiple} />
      <output aria-label="多选并确认 · 已保存值">{JSON.stringify(multiple ?? null)}</output>
    </div>
    <div>
      <p>严格选择</p>
      <CCascader editMode="direct" checkStrictly pathMode options={regions}
        aria-label="严格选择" value={strict} onValueChange={setStrict} />
      <output aria-label="严格选择 · 已保存值">{JSON.stringify(strict ?? null)}</output>
    </div>
  </div>;
}
