export default function DestroyOnHide() {
  return (
    <CCollapse defaultValue={["1", 2]} destroyOnHide>
      <CCollapse.Item title="北京今日头条科技有限公司" name="1">
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item title="北京今日头条科技有限公司" name={2}>
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item
        title="北京今日头条科技有限公司"
        name="3"
        showExpandIcon={false}
      >
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
