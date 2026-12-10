import { useState } from "react";

export default function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <CButton style={{ marginBottom: 8 }} onClick={() => setLoading((value) => !value)}>
        {loading ? "Close" : "Open"}
      </CButton>
      <CLoading tip="LOADING" loading={loading}>
        <CCard
          title="Introduction"
          description="Cedar includes React components for enterprise desktop apps."
        />
      </CLoading>
    </>
  );
}
