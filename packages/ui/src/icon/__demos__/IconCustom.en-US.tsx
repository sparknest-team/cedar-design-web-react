export default function IconCustom() {
  return (
    <CIcon size={40} color="currentColor">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        role="img"
        aria-label="Custom diamond icon"
      >
        <path d="M12 2 22 12 12 22 2 12Z" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    </CIcon>
  );
}
