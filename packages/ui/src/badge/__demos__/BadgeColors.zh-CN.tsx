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

export default function BadgeColors() {
  return (
    <CSpace direction="column">
      <CSpace wrap>
        {statuses.map((status) => (
          <CBadge
            key={status}
            status={status}
            mode="inline"
            description={status}
            content={1}
          />
        ))}
      </CSpace>
      <CSpace wrap>
        {statuses.map((status) => (
          <CBadge key={status} status={status} content={status} />
        ))}
      </CSpace>
      <CSpace wrap>
        {statuses.map((status) => (
          <CBadge
            key={status}
            variant="tonal"
            status={status}
            content={status}
          />
        ))}
      </CSpace>
      <CSpace wrap>
        <CBadge color="#7816ff" textColor="#ffffff" content="紫色" />
        <CBadge color="#005f73" textColor="#ffffff" content="青色" />
      </CSpace>
    </CSpace>
  );
}
