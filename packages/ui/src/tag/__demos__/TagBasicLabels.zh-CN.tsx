export default function TagBasicLabels() {
  return (
    <>
      <CSpace wrap>
        <CTag>默认</CTag>
        <CTag>标签 1</CTag>
        <CTag>标签 2</CTag>
        <CTag icon={<CIconCheckCircleFill />}>已完成</CTag>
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
