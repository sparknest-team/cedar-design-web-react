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
        <CButton>点击触发</CButton>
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
        <CButton>悬浮触发</CButton>
      </CMenu>
    </CSpace>
  );
}
