import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderComplete() {
  return (
    <CCard variant="outline" size="md">
      <CPageHeader
        showBack
        title="Design system"
        subtitle="Project overview"
        onBack={() => Message.info({ content: "Go back" })}
        header={
          <CBreadcrumb>
            <CBreadcrumb.Item>Workspace</CBreadcrumb.Item>
            <CBreadcrumb.Item>Project</CBreadcrumb.Item>
          </CBreadcrumb>
        }
        avatar={
          <CAvatar shape="square" size={40}>
            D
          </CAvatar>
        }
        extra={
          <CSpace size="sm" wrap>
            <CButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</CButton>
            <CButton status="primary" onClick={() => Message.info({ content: "Create a task" })}>
              Create task
            </CButton>
          </CSpace>
        }
        footer={
          <>
            <CDivider spacing={[0, 16]} />
            <CSpace justify="space-between" size="sm" wrap>
              <small>Project ID DS-001</small>
              <small>Updated today</small>
            </CSpace>
          </>
        }
      >
        <CRow gutter={[24, 24]} align="center" justify="space-between">
          <CCol xs={24} lg={14}>
            <CSpace direction="column" size="lg">
              <span>Shared design guidelines and component resources for the team.</span>
              <CDescriptions column={2} size="sm">
                <CDescriptions.DescriptionsItem label="Owner">Alex</CDescriptions.DescriptionsItem>
                <CDescriptions.DescriptionsItem label="Team">Design platform</CDescriptions.DescriptionsItem>
              </CDescriptions>
            </CSpace>
          </CCol>
          <CCol xs={24} lg={8}>
            <CGrid cols={3} colGap={24}>
              <CGrid.Item>
                <CStatistic title="Component" value={48} tabularNums />
              </CGrid.Item>
              <CGrid.Item>
                <CStatistic title="Active" value={12} tabularNums />
              </CGrid.Item>
              <CGrid.Item>
                <CStatistic title="Member" value={8} tabularNums />
              </CGrid.Item>
            </CGrid>
          </CCol>
        </CRow>
      </CPageHeader>
    </CCard>
  );
}
