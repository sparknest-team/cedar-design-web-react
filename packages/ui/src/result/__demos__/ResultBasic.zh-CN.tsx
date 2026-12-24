import { useState } from "react";

const statuses = [
  "info",
  "success",
  "warning",
  "danger",
  "question",
  "empty",
] as const;

export default function ResultBasic() {
  const [index, setIndex] = useState(0);
  const status = statuses[index];
  return (
    <CResult
      data-demo-result
      status={status}
      title={"结果状态：" + status}
      subtitle="本地状态预览"
      extra={
        <>
          <CSpace wrap>
            <CButton
              status="primary"
              onClick={() => setIndex((index + 1) % statuses.length)}
            >
              下一个状态
            </CButton>
            <CButton onClick={() => setIndex(0)}>重置状态</CButton>
          </CSpace>
          <p aria-live="polite">当前状态：{status}</p>
        </>
      }
    />
  );
}
