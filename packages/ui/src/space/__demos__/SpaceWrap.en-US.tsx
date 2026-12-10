export default function SpaceWrap() {
  return (
    <CSpace wrap>
      {Array.from({ length: 20 }, (_, index) => (
        <CButton key={index} status="primary">
          Item{index + 1}
        </CButton>
      ))}
    </CSpace>
  );
}
