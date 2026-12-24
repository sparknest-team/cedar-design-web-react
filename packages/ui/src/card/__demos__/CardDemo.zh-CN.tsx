import { useState } from "react";

export default function CardDemo() {
  const [floating, setFloating] = useState(false);
  return (
    <CCard
      floating={floating}
      onFloatingChange={setFloating}
      title="项目概览"
      floatingDuration={250}
      footer={
        <CButton status="primary" onClick={() => setFloating(true)}>
          展开
        </CButton>
      }
      floatingContent={<p style={{ padding: 16 }}>展开后的项目详情。</p>}
      closeButton={
        <CButton
          aria-label="关闭展开的卡片"
          onClick={event => {
            event.stopPropagation();
            setFloating(false);
          }}
        >
          关闭
        </CButton>
      }
    >
      摘要内容
    </CCard>
  );
}
