export default function Padding() {
  return (
    <CTabs itemStyle={{ padding: 0 }} defaultValue="2">
      <CTabsNavs style={{ paddingInline: 0 }}>
        <CTabNav name="1" title="Tab 1" />
        <CTabNav name="2" title="Tab 2" />
        <CTabNav name="3" title="Tab 3" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="1">
          <div style={{ padding: 24 }}>
            Set content spacing via itemStyle and remove padding at both ends of navigation via
            TabsNavs style.
          </div>
        </CTabItem>
        <CTabItem name="2">Content of Tab Panel 2</CTabItem>
        <CTabItem name="3">Content of Tab Panel 3</CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
