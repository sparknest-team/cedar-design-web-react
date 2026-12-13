export default function CustomText() {
  return <CSpace wrap>
    <CSwitch aria-label="文字属性" checkedText="ON" uncheckedText="OFF" />
    <CSwitch aria-label="自定义文字" shape="rounded" checkedText="ON" uncheckedText="OFF" />
  </CSpace>;
}
