const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;

export default function ButtonBasic() {
  return (
    <CSpace wrap size="12px">
      {statuses.map((status) => (
        <CButton key={status} status={status}>
          {status}
        </CButton>
      ))}
    </CSpace>
  );
}
