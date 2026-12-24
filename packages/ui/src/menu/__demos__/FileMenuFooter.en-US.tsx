export default function FileMenuFooter() {
  return (
    <CMenu
      content={
        <>
          <CMenuOption>Option 1</CMenuOption>
          <CMenuOption>Option 2</CMenuOption>
        </>
      }
      footer={<div style={{ padding: "8px 12px" }}>Custom footer</div>}
    >
      <CButton>Footer</CButton>
    </CMenu>
  );
}
