export default function LazyLoad() {
  return (
    <CTabs defaultValue="2" lazyLoad>
      <CTabsNavs>
        <CTabNav name="1" title="标签 1" />
        <CTabNav name="2" title="标签 2" />
        <CTabNav name="3" title="标签 3" />
      </CTabsNavs>
      <CTabsItems>
        <CTabItem name="1">标签面板 1 内容</CTabItem>
        <CTabItem name="2">标签面板 2 内容</CTabItem>
        <CTabItem name="3">标签面板 3 内容</CTabItem>
      </CTabsItems>
    </CTabs>
  );
}
