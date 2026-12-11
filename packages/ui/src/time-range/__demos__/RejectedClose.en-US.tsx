import { useState } from "react";

export default function RejectedClose() {
  const [open, setOpen] = useState(false);
  const [acceptClose, setAcceptClose] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);
  const [proposal, setProposal] = useState("");

  return <section>
    <p>Keep the panel open and confirm twice. Pick a new time to submit again.</p>
    <label><input type="checkbox" checked={acceptClose} onChange={event => setAcceptClose(event.target.checked)} /> Accept close requests</label>
    <CTimeRange editMode="direct" open={open} format="HH:mm" value={["09:00", "17:00"]} step={{ minute: 15 }}
      onOpenChange={next => {
        if (!next) setCloseRequests(count => count + 1);
        if (next || acceptClose) setOpen(next);
      }}
      onChange={next => {
        setSubmissions(count => count + 1);
        setProposal(next?.join(" – ") ?? "");
      }}
    />
    <output>Submissions {submissions} · Close requests {closeRequests} · {proposal}</output>
  </section>;
}
