export default function ExpandIcon() {
  return (
    <CCollapse
      defaultValue={["1", 2]}
      expandIcon={({ expanded }) => <span>{expanded ? "▼" : "▶"}</span>}
    >
      <CCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        name="1"
        expandIcon={({ expanded }) => <span>{expanded ? "^^" : "vv"}</span>}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name={2}>
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
