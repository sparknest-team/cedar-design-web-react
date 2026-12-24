export default function ColorPickerDisabled() {
  return (
    <CSpace>
      <CColorPicker aria-label="禁用颜色触发器" defaultValue="#00BEBE" disabled hideTrigger={false} />
      <CColorPicker aria-label="禁用色值文本触发器" defaultValue="#00BEBE" showText disabled hideTrigger={false} />
    </CSpace>
  );
}
