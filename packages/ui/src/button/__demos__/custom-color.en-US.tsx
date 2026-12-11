export default function ButtonCustomColor() {
  return (
    <CSpace wrap size="12px">
      <CButton color="#6750a4" textColor="white">
        Custom filled
      </CButton>
      <CButton
        color="linear-gradient(to bottom right, #6750a4, #d0bcff)"
        textColor="white"
      >
        Gradient
      </CButton>
      <CButton color="#6750a4" variant="text">
        Custom text
      </CButton>
      <CButton color="#6750a4" variant="outline">
        Custom outline
      </CButton>
      <CButton color="#6750a4" variant="tonal">
        Custom tonal
      </CButton>
    </CSpace>
  );
}
