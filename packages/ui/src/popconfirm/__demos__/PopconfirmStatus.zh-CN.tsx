const types = ["info", "success", "warning", "error"] as const;

export default function PopconfirmStatus() {
  return (
    <CSpace>
      {types.map(type => (
        <CPopconfirm key={type} type={type} content="确定要删除吗？">
          <CButton>点击删除</CButton>
        </CPopconfirm>
      ))}
    </CSpace>
  );
}
