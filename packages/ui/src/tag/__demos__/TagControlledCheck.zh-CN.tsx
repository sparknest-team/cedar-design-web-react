export default function TagControlledCheck() {
  return (
    <CSpace wrap>
      <CTag checkable>Awesome</CTag>
      <CTag checkable status="primary" defaultValue={false}>
        点击选中
      </CTag>
      <CTag checkable status="warning" variant="outline">
        描边状态
      </CTag>
      <CTag checkable status="success" loading>
        加载中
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
