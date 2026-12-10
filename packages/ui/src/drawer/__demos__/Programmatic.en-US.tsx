export default function Programmatic() {
  return (
    <CButton status="primary" onClick={() => CDrawer.open({ title: "Info Title", content: "This is an info message", width: 340 })}>Open Drawer</CButton>
  );
}
