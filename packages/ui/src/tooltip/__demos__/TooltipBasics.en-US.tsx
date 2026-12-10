export default function TooltipBasics() {
  return (
    <CSpace wrap>
      <CTooltip content="This is tooltip content"><CButton>Mouse over to display tooltip</CButton></CTooltip>
      <CTooltip content="This is a two-line tooltip content.This is a two-line tooltip content.">
        <CButton>Mouse over to display tooltip</CButton>
      </CTooltip>
    </CSpace>
  );
}
