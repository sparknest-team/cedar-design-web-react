export default function CustomStyle() {
  const customStyle = {
    borderRadius: "6px",
    marginBottom: "12px",
    overflow: "hidden",
  };
  return (
    <CCollapse defaultValue={["1", 2]} bordered={false}>
      <CCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name="1"
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name={2}
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
      <CCollapse.Item
        title="Beijing Toutiao Technology Co., Ltd."
        style={customStyle}
        name="3"
      >
        <div>Beijing Toutiao Technology Co., Ltd.</div>
      </CCollapse.Item>
    </CCollapse>
  );
}
