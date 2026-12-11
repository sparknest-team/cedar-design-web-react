export default function Accordion() {
  return (
    <CCollapse defaultValue={[1]} accordion>
      <CCollapse.Item title="北京今日头条科技有限公司" name="1">
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item title="北京今日头条科技有限公司" name="2">
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
      <CCollapse.Item title="北京今日头条科技有限公司" name="3">
        <div>北京今日头条科技有限公司</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
