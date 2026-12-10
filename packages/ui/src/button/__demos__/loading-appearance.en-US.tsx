export default function ButtonLoadingAppearance() {
  return (
    <CSpace wrap>
      <CButton loading loadingColor="#e05279">
        Custom color
      </CButton>
      <CButton loading loadingSize={16}>
        Custom size
      </CButton>
    </CSpace>
  );
}
