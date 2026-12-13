const statuses = ["info", "success", "warning", "danger"] as const;

export default function PopconfirmStatus() {
  return (
    <CSpace>
      {statuses.map(status => (
        <CPopconfirm key={status} status={status} content="Are you sure you want to delete?">
          <CButton>Click To Delete</CButton>
        </CPopconfirm>
      ))}
    </CSpace>
  );
}
