import { useState } from "react";

export default function RejectedClose() {
  const [open, setOpen] = useState(false);
  const [acceptClose, setAcceptClose] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);
  const [proposal, setProposal] = useState("");

  return <section>
    <p>保持弹层打开并确认两次。选择新的时间后可以再次提交。</p>
    <label><input type="checkbox" checked={acceptClose} onChange={event => setAcceptClose(event.target.checked)} /> 允许关闭</label>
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
    <output>提交次数 {submissions} · 关闭请求 {closeRequests} · {proposal}</output>
  </section>;
}
