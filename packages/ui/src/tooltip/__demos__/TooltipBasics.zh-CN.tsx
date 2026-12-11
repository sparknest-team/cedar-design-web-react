export default function TooltipBasics() {
  return (
    <CSpace wrap>
      <CTooltip content="这是一条提示信息"><CButton>悬停查看提示</CButton></CTooltip>
      <CTooltip content="这是一条分为两行显示的提示信息。这是一条分为两行显示的提示信息。">
        <CButton>悬停查看提示</CButton>
      </CTooltip>
    </CSpace>
  );
}
