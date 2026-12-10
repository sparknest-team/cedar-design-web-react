const colors = ["#3491FA", "#165DFF", "#722ED1"];

export default function TooltipCustomColors() {
  return (
    <CSpace wrap>
      {colors.map(color => (
        <CTooltip key={color} content="This is tooltip content" color={color}><CButton>{color}</CButton></CTooltip>
      ))}
    </CSpace>
  );
}
