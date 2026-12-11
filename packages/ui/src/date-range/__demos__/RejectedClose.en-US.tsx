import { useState } from "react";

export default function RejectedClose() {
  const [range, setRange] = useState(["2026-09-22", "2026-09-24"]);
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>The parent keeps the panel open. Each selection submits both dates once.</p>
      <CDateRange
        aria-label="Delivery date range"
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
            <CButton size="xs" disabled={disabled} onClick={confirm}>Confirm</CButton>
            <CButton size="xs" variant="outline" onClick={() => setOpen(false)}>Allow close</CButton>
          </CSpace>
        )}
      />
      <p role="status">Value: {range.join(" ~ ")}; Submissions: {submissions}; Rejected close: {closeRequests}</p>
    </CSpace>
  );
}
