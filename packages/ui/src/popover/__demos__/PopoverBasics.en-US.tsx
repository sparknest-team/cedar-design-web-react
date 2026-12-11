export default function PopoverBasics() {
  return (
    <CPopover title="Device status" content={
      <>
        <p>Device: production line A-03</p>
        <p>Status: running</p>
      </>
    }>
      <CButton>Click to view</CButton>
    </CPopover>
  );
}
