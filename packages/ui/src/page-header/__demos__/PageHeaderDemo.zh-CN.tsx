import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderDemo() {
  return (
    <CCard variant="outline" size="md">
      <CPageHeader
        showBack
        backButtonAriaLabel="返回项目列表"
        subtitle="项目概览"
        onBack={() => Message.info({ content: "点击返回" })}
        title={<h2 style={{ margin: 0, font: "inherit" }}>设计系统</h2>}
        extra={
          <CSpace size="sm" wrap>
            <CButton onClick={() => Message.success({ content: "已关注项目" })}>关注</CButton>
            <CButton status="primary" onClick={() => Message.info({ content: "点击创建任务" })}>
              创建任务
            </CButton>
          </CSpace>
        }
      />
    </CCard>
  );
}
