export default function CustomText() {
  return <CSpace wrap>
    <CSwitch aria-label="Text props" checkedText="ON" uncheckedText="OFF" />
    <CSwitch aria-label="Text slots" shape="rounded" checkedText="ON" uncheckedText="OFF" />
  </CSpace>;
}
