export default function Nested() {
  return (
    <CCollapse defaultValue={["1", 2]} destroyOnHide>
      <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
        <CCollapse defaultValue={["1.1"]} destroyOnHide>
          <CCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="1.1"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </CCollapse.Item>
          <CCollapse.Item
            title="Beijing Toutiao Technology Co., Ltd."
            name="1.2"
          >
            <div>Beijing Toutiao Technology Co., Ltd.</div>
          </CCollapse.Item>
        </CCollapse>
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
