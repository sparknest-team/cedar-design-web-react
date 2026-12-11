export default function BreadcrumbSeparator() {
  return (
    <CSpace direction="column">
      <CBreadcrumb separator={<CIconObliqueLine />}>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <CBreadcrumb separator="~">
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <CBreadcrumb separator={<CIconObliqueLine />}>
        <CBreadcrumb.Item separator="->">Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
    </CSpace>
  );
}
