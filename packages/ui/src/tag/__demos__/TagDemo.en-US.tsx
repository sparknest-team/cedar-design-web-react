export default function TagDemo() {
  return (
    <CSpace wrap>
      <CTag closable closeButtonAriaLabel="Remove Tag">
        Tag
      </CTag>
      <CTag closable icon={<CIconStar />}>
        Tag
      </CTag>
    </CSpace>
  );
}
