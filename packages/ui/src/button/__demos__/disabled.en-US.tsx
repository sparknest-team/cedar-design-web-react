import { useState } from "react";

export default function ButtonDisabled() {
  const [clicks, setClicks] = useState(0);

  return (
    <>
      {" "}
      <CSpace wrap size="12px">
        <CButton disabled onClick={() => setClicks((n) => n + 1)}>
          Disabled button
        </CButton>
        <CButton
          component="a"
          href="#blocked-button-link"
          disabled
          onClick={() => setClicks((n) => n + 1)}
        >
          Disabled link
        </CButton>
        <CButton
          component="a"
          href="#blocked-button-link"
          loading
          onClick={() => setClicks((n) => n + 1)}
        >
          Loading link
        </CButton>
      </CSpace>
      <p aria-live="polite">Blocked clicks: {clicks}</p>
    </>
  );
}
