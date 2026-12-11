export default function ButtonLoadingAppearance() {
  return (
    <CSpace wrap>
      <CButton loading loadingColor="#e05279">
        自定义颜色
      </CButton>
      <CButton loading loadingSize={16}>
        自定义尺寸
      </CButton>
    </CSpace>
  );
}
