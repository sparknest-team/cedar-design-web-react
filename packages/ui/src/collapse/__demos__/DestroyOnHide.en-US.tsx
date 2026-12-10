export default function DestroyOnHide() {
  return (
    <CCollapse defaultValue={["1", 2]} destroyOnHide>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name={2}>
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        name="3"
        showExpandIcon={false}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
