import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderSurface() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="breadcrumb">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>breadcrumb</h4>
        <CCard variant="outline" size="md">
          <CPageHeader
            title="Design system"
            subtitle="Project overview"
            header={
              <CBreadcrumb>
                <CBreadcrumb.Item>Workspace</CBreadcrumb.Item>
                <CBreadcrumb.Item>Project</CBreadcrumb.Item>
                <CBreadcrumb.Item>Design system</CBreadcrumb.Item>
              </CBreadcrumb>
            }
          />
        </CCard>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="transparent">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>transparent</h4>
        <CCard variant="tonal" size="md">
          <CPageHeader
            title="Design system"
            subtitle="Project overview"
            extra={
              <CButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</CButton>
            }
          >
            <span>The transparent header blends into the background.</span>
          </CPageHeader>
        </CCard>
      </section>
    </div>
  );
}
