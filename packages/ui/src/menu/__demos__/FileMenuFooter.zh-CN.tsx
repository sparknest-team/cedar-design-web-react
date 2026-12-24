export default function FileMenuFooter() {
  return (
    <CMenu
      content={
        <>
          <CMenuOption>Option 1</CMenuOption>
          <CMenuOption>Option 2</CMenuOption>
        </>
      }
      footer={<div style={{ padding: "8px 12px" }}>自定义页脚</div>}
    >
      <CButton>页脚</CButton>
    </CMenu>
  );
}
