export default function ColorPickerDisabled() {
  return (
    <CSpace>
      <CColorPicker aria-label="Disabled color trigger" defaultValue="#00BEBE" disabled hideTrigger={false} />
      <CColorPicker aria-label="Disabled color trigger with text" defaultValue="#00BEBE" showText disabled hideTrigger={false} />
    </CSpace>
  );
}
