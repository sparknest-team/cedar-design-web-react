export default function CustomControl() {
  return <CCheckbox defaultChecked indeterminate
    renderCheckbox={({ checked, indeterminate }) => <span aria-hidden="true">{indeterminate ? "−" : checked ? "✓" : "□"}</span>}>
    Custom checkbox mark
  </CCheckbox>;
}
