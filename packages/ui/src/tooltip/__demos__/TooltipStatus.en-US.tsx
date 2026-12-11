const statuses = ["default", "primary", "info", "success", "warning", "danger"] as const;

export default function TooltipStatus() {
  return (
    <CSpace wrap>
      {statuses.map(status => (
        <CTooltip key={status} status={status} content={status}>
          <CButton status={status === "default" ? undefined : status}>{status}</CButton>
        </CTooltip>
      ))}
    </CSpace>
  );
}
