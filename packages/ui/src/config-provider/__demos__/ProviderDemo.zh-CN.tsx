import { useState } from "react";

export default function DeliverySettings() {
  const [large, setLarge] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CButton onClick={() => setLarge(value => !value)}>切换尺寸</CButton>
      <CConfigProvider size={large ? "lg" : "sm"}>
        <CSpace>
          <CInput placeholder="继承全局尺寸" />
          <CButton>继承尺寸</CButton>
        </CSpace>
      </CConfigProvider>
      <p role="status" style={{ margin: 0 }}>当前尺寸：{large ? "lg" : "sm"}</p>
    </CSpace>
  );
}
