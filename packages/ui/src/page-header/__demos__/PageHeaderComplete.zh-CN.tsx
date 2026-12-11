import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderComplete() {
  return (
    <CCard variant="outline" size="md">
      <CPageHeader
        showBack
        title="设计系统"
        subtitle="项目概览"
        onBack={() => Message.info({ content: "点击返回" })}
        header={
          <CBreadcrumb>
            <CBreadcrumb.Item>工作台</CBreadcrumb.Item>
            <CBreadcrumb.Item>项目</CBreadcrumb.Item>
          </CBreadcrumb>
        }
        avatar={
          <CAvatar shape="square" size={40}>
            D
          </CAvatar>
        }
        extra={
          <CSpace size="sm" wrap>
            <CButton onClick={() => Message.success({ content: "已关注项目" })}>关注</CButton>
            <CButton status="primary" onClick={() => Message.info({ content: "点击创建任务" })}>
              创建任务
            </CButton>
          </CSpace>
        }
        footer={
          <>
            <CDivider spacing={[0, 16]} />
            <CSpace justify="space-between" size="sm" wrap>
              <small>项目编号 DS-001</small>
              <small>最近更新：今天</small>
            </CSpace>
          </>
        }
      >
        <CRow gutter={[24, 24]} align="center" justify="space-between">
          <CCol xs={24} lg={14}>
            <CSpace direction="column" size="lg">
              <span>统一设计规范与组件资源，帮助团队高效协作。</span>
              <CDescriptions column={2} size="sm">
                <CDescriptions.DescriptionsItem label="负责人">林晓</CDescriptions.DescriptionsItem>
                <CDescriptions.DescriptionsItem label="所属团队">设计平台</CDescriptions.DescriptionsItem>
              </CDescriptions>
            </CSpace>
          </CCol>
          <CCol xs={24} lg={8}>
            <CGrid cols={3} colGap={24}>
              <CGrid.Item>
                <CStatistic title="组件" value={48} tabularNums />
              </CGrid.Item>
              <CGrid.Item>
                <CStatistic title="进行中" value={12} tabularNums />
              </CGrid.Item>
              <CGrid.Item>
                <CStatistic title="成员" value={8} tabularNums />
              </CGrid.Item>
            </CGrid>
          </CCol>
        </CRow>
      </CPageHeader>
    </CCard>
  );
}
