export default function PaperBasic() {
  return (
    <CSpace wrap>
      <CPaper width={120} height={80}>
        表面
      </CPaper>
      <CPaper bordered width={120} height={80}>
        边框
      </CPaper>
      <CPaper bordered elevation={2} style={{ padding: 16, minWidth: 144, lineHeight: "17px" }}>
        边框和阴影
      </CPaper>
      <CPaper radius={12} width={120} height={80} elevation={2}>
        圆角
      </CPaper>
      <CPaper round width={80} height={80} bordered />
      <CPaper inline bordered style={{ minWidth: 36, lineHeight: "17px" }}>
        行内
      </CPaper>
      <CPaper ripple bordered width={120} height={80}>
        水波纹
      </CPaper>
    </CSpace>
  );
}
