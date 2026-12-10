export default function ButtonCustomColor() {
  return (
    <CSpace wrap size="12px">
      <CButton color="#6750a4" textColor="white">
        自定义填充
      </CButton>
      <CButton
        color="linear-gradient(to bottom right, #6750a4, #d0bcff)"
        textColor="white"
      >
        渐变
      </CButton>
      <CButton color="#6750a4" variant="text">
        自定义文本
      </CButton>
      <CButton color="#6750a4" variant="outline">
        自定义描边
      </CButton>
      <CButton color="#6750a4" variant="tonal">
        自定义浅底
      </CButton>
    </CSpace>
  );
}
