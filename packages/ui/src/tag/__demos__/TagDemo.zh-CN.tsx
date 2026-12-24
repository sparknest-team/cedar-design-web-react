export default function TagDemo() {
  return (
    <CSpace wrap>
      <CTag closable closeButtonAriaLabel="移除标签">
        标签
      </CTag>
      <CTag closable icon={<CIconStar />}>
        标签
      </CTag>
    </CSpace>
  );
}
