export default function Padding() {
  return (
    <CTabs itemStyle={{ padding: 0 }} defaultValue="2">
      <CTabsNavs style={{ paddingInline: 0 }}>
        <CTabNav name="1" title="标签 1" />
        <CTabNav name="2" title="标签 2" />
        <CTabNav name="3" title="标签 3" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="1">
          <div style={{ padding: 24 }}>
            通过 itemStyle 设置内容间距，并通过 TabsNavs 的 style 去掉导航两端内边距
          </div>
        </CTabItem>
        <CTabItem name="2">标签面板 2 内容</CTabItem>
        <CTabItem name="3">标签面板 3 内容</CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
