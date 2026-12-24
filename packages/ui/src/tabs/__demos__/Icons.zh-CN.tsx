export default function Icons() {
  return (
    <CSpace direction="column" size="lg">
      <CTabs>
        <CTabsNavs>
          <CTabNav name="1" icon={<CIconCalendar />} title="标签 1" />
          <CTabNav name="2" icon={<CIconClockCircle />} title="标签 2" />
          <CTabNav name="3" icon={<CIconUser />} title="标签 3" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">标签面板 1 内容</CTabItem>
          <CTabItem name="2">标签面板 2 内容</CTabItem>
          <CTabItem name="3">标签面板 3 内容</CTabItem>
        </CTabsItems>
      </CTabs>

      <CTabs>
        <CTabsNavs>
          <CTabNav name="1" itemVertical icon={<CIconCalendar />} title="日历" />
          <CTabNav name="2" itemVertical icon={<CIconClockCircle />} title="时钟" />
          <CTabNav name="3" itemVertical icon={<CIconUser />} title="用户" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">标签面板 1 内容</CTabItem>
          <CTabItem name="2">标签面板 2 内容</CTabItem>
          <CTabItem name="3">标签面板 3 内容</CTabItem>
        </CTabsItems>
      </CTabs>
    </CSpace>
  );
}
