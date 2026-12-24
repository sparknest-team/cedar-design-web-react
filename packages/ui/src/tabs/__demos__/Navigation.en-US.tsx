export default function Navigation() {
  return (
    <CTabs defaultValue="overview">
      <CTabsNavs aria-label="Content category">
        <CTabNav name="overview" title="Overview" />
        <CTabNav name="details" title="Details" />
        <CTabNav name="settings" title="Settings" />
      </CTabsNavs>
    </CTabs>
  );
}
