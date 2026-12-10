export default function PopoverBasics() {
  return (
    <CPopover title="设备状态" content={
      <>
        <p>设备：生产线 A-03</p>
        <p>状态：运行中</p>
      </>
    }>
      <CButton>点击查看</CButton>
    </CPopover>
  );
}
