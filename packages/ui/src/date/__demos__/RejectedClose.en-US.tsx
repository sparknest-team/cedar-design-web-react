import { useState } from "react";

export default function RejectedClose() {
  const [value, setValue] = useState("2026-09-22");
  const [open, setOpen] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);
  const [commits, setCommits] = useState(0);

  return (
    <CSpace direction="column" size={12}>
      <p>The parent keeps the panel open. Choose a new date and confirm again to compare the submission count.</p>
      <CDate
        aria-label="Select date"
        value={value}
        open={open}
        onOpenChange={(next) => {
          if (next) setOpen(true);
          else setCloseRequests((count) => count + 1);
        }}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next);
        }}
        onChange={() => setCommits((count) => count + 1)}
        actions={({ confirm, disabled }) => (
          <>
            <CButton disabled={disabled} onClick={confirm}>Confirm</CButton>
            <CButton onClick={() => setOpen(false)}>Allow closing</CButton>
          </>
        )}
      />
      <span data-test="date-transaction-state">
        Value: {value}; Submissions: {commits}; Rejected close requests: {closeRequests}
      </span>
    </CSpace>
  );
}
