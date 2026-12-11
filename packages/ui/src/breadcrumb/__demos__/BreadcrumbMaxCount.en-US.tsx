const maxRoutes = [
  { path: "/", label: "Home" },
  { path: "/sub-home", label: "Sub Home" },
  { path: "/all-channel", label: "All Channel" },
  { path: "/channel", label: "Channel" },
  { path: "/news", label: "News" },
  { path: "/post", label: "Post" },
];

export default function BreadcrumbMaxCount() {
  return (
    <CSpace direction="column">
      <CBreadcrumb maxCount={3}>
        <CBreadcrumb.Item>Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>Sub Home</CBreadcrumb.Item>
        <CBreadcrumb.Item>All Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>Channel</CBreadcrumb.Item>
        <CBreadcrumb.Item>News</CBreadcrumb.Item>
        <CBreadcrumb.Item>Post</CBreadcrumb.Item>
      </CBreadcrumb>
      <CBreadcrumb
        routes={maxRoutes}
        maxCount={3}
        onClick={(event) => {
          event.preventDefault();
        }}
        moreIcon={({ omittedItems }) => (
          <CTooltip
            trigger={["hover", "focus", "click"]}
            content={omittedItems.map((item) => item.label).join(" / ")}
          >
            <CButton
              htmlType="button"
              variant="text"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 44,
                minHeight: 44,
                padding: 0,
                border: 0,
                color: "inherit",
                background: "transparent",
                cursor: "pointer",
              }}
              aria-label="Show hidden path"
            >
              <CIconMore aria-hidden="true" />
            </CButton>
          </CTooltip>
        )}
      />
    </CSpace>
  );
}
