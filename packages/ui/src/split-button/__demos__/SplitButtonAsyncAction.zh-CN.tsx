import { useEffect, useRef, useState } from "react";

export default function SplitButtonAsyncAction() {
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(0);
  const [drafts, setDrafts] = useState(0);
  const job = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(job.current), []);

  function publish() {
    if (job.current !== undefined) return;
    setPending(true);
    job.current = setTimeout(() => {
      job.current = undefined;
      setCompleted(value => value + 1);
      setPending(false);
    }, 1200);
  }
  return (
    <CSpace align="center" size={12}>
      <CSplitButton buttonProps={{ loading: pending }} onClick={publish}
        triggerButtonProps={{ "aria-label": "发布菜单" }}
        onSelect={() => setDrafts(count => count + 1)}
        content={<CMenuOption value="draft">保存为草稿</CMenuOption>}>
        发布
      </CSplitButton>
      <output aria-live="polite">发布次数 {completed} · 草稿 {drafts}</output>
    </CSpace>
  );
}
