import { useId } from "react";

export default function IconSymbols() {
  const symbol = useId() + "-dispatch";

  return (
    <div>
      <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true">
        <symbol id={symbol} viewBox="0 0 24 24">
          <path fill="none" stroke="currentColor" strokeWidth={2} d="M4 6h16v12H4zm0 0 8 6 8-6" />
        </symbol>
      </svg>
      <CIcon size={28} color="#216ca6" role="img" aria-label="Dispatch envelope">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href={"#" + symbol} /></svg>
      </CIcon>
    </div>
  );
}
