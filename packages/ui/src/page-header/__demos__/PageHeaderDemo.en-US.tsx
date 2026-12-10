import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function PageHeaderDemo() {
  return (
    <CCard variant="outline" size="md">
      <CPageHeader
        showBack
        backButtonAriaLabel="Back to projects"
        subtitle="Project overview"
        onBack={() => Message.info({ content: "Go back" })}
        title={<h2 style={{ margin: 0, font: "inherit" }}>Design system</h2>}
        extra={
          <CSpace size="sm" wrap>
            <CButton onClick={() => Message.success({ content: "Followed projects" })}>Follow</CButton>
            <CButton status="primary" onClick={() => Message.info({ content: "Create a task" })}>
              Create task
            </CButton>
          </CSpace>
        }
      />
    </CCard>
  );
}
