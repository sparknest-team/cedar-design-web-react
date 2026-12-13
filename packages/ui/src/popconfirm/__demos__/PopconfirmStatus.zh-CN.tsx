const statuses = ["info", "success", "warning", "danger"] as const;

export default function PopconfirmStatus() {
  return (
    <CSpace>
      {statuses.map(status => (
        <CPopconfirm key={status} status={status} content="确定要删除吗？">
          <CButton>点击删除</CButton>
        </CPopconfirm>
      ))}
    </CSpace>
  );
}
