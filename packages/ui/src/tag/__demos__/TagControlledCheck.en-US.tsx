export default function TagControlledCheck() {
  return (
    <CSpace wrap>
      <CTag checkable>Awesome</CTag>
      <CTag checkable status="primary" defaultValue={false}>
        Click to select
      </CTag>
      <CTag checkable status="warning" variant="outline">
        Outline state
      </CTag>
      <CTag checkable status="success" loading>
        Loading
      </CTag>
      <CTag checkable color="red" defaultValue={true}>
        Toutiao
      </CTag>
      <CTag checkable color="brand" defaultValue={true}>
        Lark
      </CTag>
    </CSpace>
  );
}
