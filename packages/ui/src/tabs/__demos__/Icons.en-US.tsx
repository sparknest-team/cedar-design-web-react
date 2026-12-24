export default function Icons() {
  return (
    <CSpace direction="column" size="lg">
      <CTabs>
        <CTabsNavs>
          <CTabNav name="1" icon={<CIconCalendar />} title="Tab 1" />
          <CTabNav name="2" icon={<CIconClockCircle />} title="Tab 2" />
          <CTabNav name="3" icon={<CIconUser />} title="Tab 3" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">Content of Tab Panel 1</CTabItem>
          <CTabItem name="2">Content of Tab Panel 2</CTabItem>
          <CTabItem name="3">Content of Tab Panel 3</CTabItem>
        </CTabsItems>
      </CTabs>

      <CTabs>
        <CTabsNavs>
          <CTabNav name="1" itemVertical icon={<CIconCalendar />} title="Calendar" />
          <CTabNav name="2" itemVertical icon={<CIconClockCircle />} title="Clock" />
          <CTabNav name="3" itemVertical icon={<CIconUser />} title="User" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">Content of Tab Panel 1</CTabItem>
          <CTabItem name="2">Content of Tab Panel 2</CTabItem>
          <CTabItem name="3">Content of Tab Panel 3</CTabItem>
        </CTabsItems>
      </CTabs>
    </CSpace>
  );
}
