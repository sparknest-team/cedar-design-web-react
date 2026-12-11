import { useState } from "react";

export default function RejectedClose() {
  const [date, setDate] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>Close requests are rejected by the parent. Selecting a new date allows another confirmation without duplicate commits.</p>
      <CDate
        aria-label="Delivery date"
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
            <CButton size="xs" disabled={disabled} onClick={confirm}>Confirm</CButton>
            <CButton size="xs" variant="outline" onClick={() => setOpen(false)}>Allow close</CButton>
          </CSpace>
        )}
      />
      <p role="status">Date: {date} · Submissions: {submissions} · Rejected close requests: {closeRequests}</p>
    </CSpace>
  );
}
