import { useState } from "react";

export default function RejectedClose() {
  const [range, setRange] = useState(["2026-09-22", "2026-09-24"]);
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>关闭请求会被父级拒绝；修改起止日期后可再次确认，重复确认不应重复提交。</p>
      <CDateRange
        aria-label="送达日期范围"
        value={range}
        rangeGrouping="part"
        editMode="click"
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
        }}
        onChange={() => setSubmissions((count) => count + 1)}
        actions={({ confirm, disabled }) => (
          <CSpace size={8}>
            <CButton size="xs" disabled={disabled} onClick={confirm}>确认</CButton>
            <CButton size="xs" variant="outline" onClick={() => setOpen(false)}>允许关闭</CButton>
          </CSpace>
        )}
      />
      <p role="status">值：{range.join(" ~ ")}；提交：{submissions}；拒绝关闭：{closeRequests}</p>
    </CSpace>
  );
}
