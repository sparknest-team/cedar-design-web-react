export default function BreadcrumbIcon() {
  return (
    <CSpace direction="column">
      <CBreadcrumb>
        <CBreadcrumb.Item>
          <CIconHome role="img" aria-label="Home" />
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
      <CBreadcrumb>
        <CBreadcrumb.Item>
          <CIconHome role="img" aria-label="Home" />
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>
          <CIconLink /> Channel
        </CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
      </CBreadcrumb>
    </CSpace>
  );
}
