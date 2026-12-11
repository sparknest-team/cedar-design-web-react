import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function RateCommitGuard() {
  const [score, setScore] = useState<number | null>(3);
  const [message, setMessage] = useState("");
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CRate aria-label="编辑评分" value={score} onValueChange={setScore}
          editMode="click" allowHalf clearable emptyValue={null} emptyText="未评分"
          beforeCommit={({ value }) => {
            const allowed = value === null || value >= 2;
            setMessage(allowed ? "" : "请至少选择 2 分，或清空评分。");
            return allowed;
          }} />
        <output aria-live="polite">已保存 {score ?? "未评分"}</output>
        <p role="status">{message}</p>
      </section>
    </CConfigProvider>
  );
}
