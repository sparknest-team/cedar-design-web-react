export default function BadgeDot() {
  return (
    <CSpace wrap size={24}>
      <CBadge dot content={1}>
        <span
          style={{
            display: "inline-block",
            padding: "12px",
            border: "1px solid currentColor",
            borderRadius: "4px",
          }}
        >
          Inbox
        </span>
      </CBadge>
      <CBadge dot content={1} offsetX={6} offsetY={-2}>
        <CLink href="#" onClick={(event) => event.preventDefault()}>
          Messages
        </CLink>
      </CBadge>
    </CSpace>
  );
}
