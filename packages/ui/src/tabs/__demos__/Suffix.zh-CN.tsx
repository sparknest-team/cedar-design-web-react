export default function Suffix() {
  return (
    <CTabs>
      <CTabsNavs suffix={<CButton>操作</CButton>}>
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
