export default function DisabledMenuActions() {
  return (
    <CSpace wrap>
      <CMenu disabled content={<CMenuOption label="Option 1" />}>
        <CButton disabled>Disabled menu</CButton>
      </CMenu>
      <CMenu
        content={
          <>
            <CMenuOption label="Available options" />
            <CMenuOption label="Disabled item" disabled />
            <CMenuOption label="Another available option" />
          </>
        }
      >
        <CButton>Disabled option</CButton>
      </CMenu>
    </CSpace>
  );
}
