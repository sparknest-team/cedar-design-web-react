import { useState } from "react";

export default function DeliverySettings() {
  const [large, setLarge] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CButton onClick={() => setLarge(value => !value)}>Change size</CButton>
      <CConfigProvider size={large ? "lg" : "sm"}>
        <CSpace>
          <CInput placeholder="Inherit global size" />
          <CButton>Inherit size</CButton>
        </CSpace>
      </CConfigProvider>
      <p role="status" style={{ margin: 0 }}>Current size: {large ? "lg" : "sm"}</p>
    </CSpace>
  );
}
