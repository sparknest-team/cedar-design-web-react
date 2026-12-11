export default function Programmatic() {
  return (
    <CButton status="primary" onClick={() => CDrawer.open({ title: "信息标题", content: "这是一条提示信息。", width: 340 })}>打开抽屉</CButton>
  );
}
