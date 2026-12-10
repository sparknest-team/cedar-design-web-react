import { useState } from "react";

export default function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <CButton style={{ marginBottom: 8 }} onClick={() => setLoading((value) => !value)}>
        {loading ? "关闭" : "打开"}
      </CButton>
      <CLoading tip="加载中" loading={loading}>
        <CCard title="介绍" description="Cedar 是一个基于 React 的企业级桌面端组件库。" />
      </CLoading>
    </>
  );
}
