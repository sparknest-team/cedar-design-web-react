import { useState } from "react";

export default function InputTagLoadingState() {
  const [loading, setLoading] = useState(true);
  return (
    <CSpace direction="column" style={{ width: "100%" }} size={16}>
      <CForm layout="vertical">
        <CFormItem label="Loading">
          <CSwitch aria-label="Loading" value={loading} onValueChange={(next) => setLoading(next === true)} />
        </CFormItem>
      </CForm>
      <CInputTag aria-label="Controlled loading tag input" loading={loading} defaultValue={["Example"]} />
      <p style={{ margin: 0 }}>Loading is controlled by business state.</p>
    </CSpace>
  );
}
