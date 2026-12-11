export default function TagBasicLabels() {
  return (
    <>
      <CSpace wrap>
        <CTag>Default</CTag>
        <CTag>Tag 1</CTag>
        <CTag>Tag 2</CTag>
        <CTag icon={<CIconCheckCircleFill />}>Complete</CTag>
      </CSpace>
      <br />
      <CSpace wrap>
        <CTag>gray</CTag>
        <CTag color="brand">brand</CTag>
        <CTag color="green">green</CTag>
        <CTag color="orange">orange</CTag>
        <CTag color="red">red</CTag>
        <CTag color="blue">blue</CTag>
      </CSpace>
    </>
  );
}
