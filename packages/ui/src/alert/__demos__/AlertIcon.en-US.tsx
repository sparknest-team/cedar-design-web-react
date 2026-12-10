export default function AlertIcon() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CAlert icon={<CIconFaceSmileFill aria-hidden="true" />}>
        This is an alert with a custom icon.
      </CAlert>
      <CAlert
        status="default"
        icon={<CIconExclamationCircleFill aria-hidden="true" />}
      >
        Default type can still show a custom icon via slot.
      </CAlert>
    </CSpace>
  );
}
