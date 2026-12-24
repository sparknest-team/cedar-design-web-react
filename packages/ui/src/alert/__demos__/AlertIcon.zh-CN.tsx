export default function AlertIcon() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CAlert icon={<CIconFaceSmileFill aria-hidden="true" />}>
        这是一条使用自定义图标的提示。
      </CAlert>
      <CAlert
        status="default"
        icon={<CIconExclamationCircleFill aria-hidden="true" />}
      >
        中性状态同样可通过 icon 属性展示自定义图标。
      </CAlert>
    </CSpace>
  );
}
