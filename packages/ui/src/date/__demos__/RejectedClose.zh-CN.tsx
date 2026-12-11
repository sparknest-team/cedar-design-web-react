import { useState } from "react";

export default function RejectedClose() {
  const [date, setDate] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>关闭请求会被父级拒绝；选择新日期后可再次确认，重复确认不会重复提交。</p>
      <CDate
        aria-label="送达日期"
        value={date}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (typeof next === "string") setDate(next);
        }}
        onChange={() => setSubmissions((count) => count + 1)}
        actions={({ confirm, disabled }) => (
          <CSpace size={8}>
            <CButton size="xs" disabled={disabled} onClick={confirm}>确认</CButton>
            <CButton size="xs" variant="outline" onClick={() => setOpen(false)}>允许关闭</CButton>
          </CSpace>
        )}
      />
      <p role="status">值：{date}；提交：{submissions}；拒绝关闭：{closeRequests}</p>
    </CSpace>
  );
}
