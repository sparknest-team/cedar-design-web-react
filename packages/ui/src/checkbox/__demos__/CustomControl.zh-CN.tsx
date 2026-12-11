export default function CustomControl() {
  return <CCheckbox defaultChecked indeterminate
    renderCheckbox={({ checked, indeterminate }) => <span aria-hidden="true">{indeterminate ? "−" : checked ? "✓" : "□"}</span>}>
    自定义复选标记
  </CCheckbox>;
}
