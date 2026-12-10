const types = ["info", "success", "warning", "error"] as const;

export default function PopconfirmStatus() {
  return (
    <CSpace>
      {types.map(type => (
        <CPopconfirm key={type} type={type} content="Are you sure you want to delete?">
          <CButton>Click To Delete</CButton>
        </CPopconfirm>
      ))}
    </CSpace>
  );
}
