export default function CollapseDemo() {
  return (
    <CCollapse defaultValue={["1", 2]}>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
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
