export default function PaperBasic() {
  return (
    <CSpace wrap>
      <CPaper width={120} height={80}>
        Surface
      </CPaper>
      <CPaper bordered width={120} height={80}>
        Border
      </CPaper>
      <CPaper bordered elevation={2} style={{ padding: 16 }}>
        Border + shadow
      </CPaper>
      <CPaper radius={12} width={120} height={80} elevation={2}>
        Radius
      </CPaper>
      <CPaper round width={80} height={80} bordered />
      <CPaper inline bordered>
        Inline
      </CPaper>
      <CPaper ripple bordered width={120} height={80}>
        Ripple
      </CPaper>
    </CSpace>
  );
}
