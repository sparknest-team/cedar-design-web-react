import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderSurface() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="breadcrumb">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>页头上方内容</h4>
        <CCard variant="outline" size="md">
          <CPageHeader
            title="设计系统"
            subtitle="项目概览"
            header={
              <CBreadcrumb>
                <CBreadcrumb.Item>工作台</CBreadcrumb.Item>
                <CBreadcrumb.Item>项目</CBreadcrumb.Item>
                <CBreadcrumb.Item>设计系统</CBreadcrumb.Item>
              </CBreadcrumb>
            }
          />
        </CCard>
      </section>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="transparent">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>透明底色</h4>
        <CCard variant="tonal" size="md">
          <CPageHeader
            title="设计系统"
            subtitle="项目概览"
            extra={<CButton onClick={() => Message.success({ content: "已关注项目" })}>关注</CButton>}
          >
            <span>页头默认透明，可以融入页面背景。</span>
          </CPageHeader>
        </CCard>
      </section>
    </div>
  );
}
