import { useState } from "react";

export default function RejectedClose() {
  const [value, setValue] = useState(["2026-09-22", "2026-09-24"]);
  const [open, setOpen] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>关闭请求会被父级拒绝；修改起止日期后可再次确认，重复确认不应重复提交。</p>
      <CDateRange
        aria-label="选择日期范围"
        value={value}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setValue(next);
        }}
        onChange={() => setCommits((count) => count + 1)}
        actions={({ confirm, disabled }) => (
          <>
            <CButton disabled={disabled} onClick={confirm}>
              确认
            </CButton>
            <CButton onClick={() => setOpen(false)}>允许关闭</CButton>
          </>
        )}
      />
      <span data-test="date-range-transaction-state">
        值：{value.join(" ~ ")}；提交：{commits}；拒绝关闭：{closeRequests}
      </span>
    </CSpace>
  );
}
