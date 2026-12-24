export default function Suffix() {
  return (
    <CTabs>
      <CTabsNavs suffix={<CButton>Action</CButton>}>
        <CTabNav name="1" title="Tab 1" />
        <CTabNav name="2" title="Tab 2" />
        <CTabNav name="3" title="Tab 3" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="1">Content of Tab Panel 1</CTabItem>
        <CTabItem name="2">Content of Tab Panel 2</CTabItem>
        <CTabItem name="3">Content of Tab Panel 3</CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
