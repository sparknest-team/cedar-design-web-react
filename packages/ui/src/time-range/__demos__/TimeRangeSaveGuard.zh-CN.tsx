import { useRef, useState } from "react";

type Range = (string | number | Date | undefined)[] | null | undefined;

export default function TimeRangeSaveGuard() {
  const [value, setValue] = useState<Range>(["09:00", "18:00"]);
  const [message, setMessage] = useState("");
  const attempts = useRef(0);

  return <section style={{ display: "grid", gap: 12 }}>
    <CTimeRange editMode="click" aria-label="配送时间段" format="HH:mm"
      rangeGrouping="endpoint" step={{ minute: 15 }} value={value}
      beforeCommit={async () => {
        attempts.current += 1;
        if (attempts.current === 1) {
          setMessage("首次保存被拒绝。再次确认可重试。");
          return false;
        }
        return true;
      }}
      onOpenChange={open => {
        if (open) {
          attempts.current = 0;
          setMessage("");
        }
      }}
      onValueChange={next => {
        setValue(next);
        setMessage("配送时间段已保存。");
      }} />
    <p>已保存时段{" "}<output aria-label="已保存时段">{value?.length ? value.join(" – ") : "—"}</output></p>
    <p role="status" aria-label="保存状态">{message}</p>
  </section>;
}
