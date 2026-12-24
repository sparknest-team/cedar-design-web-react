export default function ChooseMenuTrigger() {
  return (
    <CSpace wrap>
      <CMenu
        trigger="click"
        content={
          <>
            <CMenuOption label="Option 1" />
            <CMenuOption label="Option 2" />
          </>
        }
      >
        <CButton>Click trigger</CButton>
      </CMenu>
      <CMenu
        trigger="hover"
        content={
          <>
            <CMenuOption label="Option 1" />
            <CMenuOption label="Option 2" />
          </>
        }
      >
        <CButton>Hover trigger</CButton>
      </CMenu>
    </CSpace>
  );
}
