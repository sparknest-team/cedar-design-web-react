const regions = [{
  value: "east",
  label: "东区",
  children: [
    { value: "port", label: "港口站" },
    { value: "hub", label: "中心站" },
  ],
}];

export default function FieldStates() {
  return <div style={{ display: "grid", gap: 12 }}>
    <CCascader editMode="direct" aria-label="禁用" placeholder="禁用" options={regions} disabled />
    <CCascader editMode="direct" aria-label="只读" options={regions} defaultValue="port" readOnly />
    <CCascader editMode="direct" aria-label="错误" placeholder="请选择可用站点" options={regions} status="danger" />
    <CCascader editMode="direct" aria-label="加载中" placeholder="加载中" options={regions} loading />
  </div>;
}
