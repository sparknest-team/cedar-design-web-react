export default function DisabledMenuActions() {
  return (
    <CSpace wrap>
      <CMenu disabled content={<CMenuOption label="Option 1" />}>
        <CButton disabled>菜单禁用</CButton>
      </CMenu>
      <CMenu
        content={
          <>
            <CMenuOption label="可用选项" />
            <CMenuOption label="禁用选项" disabled />
            <CMenuOption label="另一个可用选项" />
          </>
        }
      >
        <CButton>选项禁用</CButton>
      </CMenu>
    </CSpace>
  );
}
