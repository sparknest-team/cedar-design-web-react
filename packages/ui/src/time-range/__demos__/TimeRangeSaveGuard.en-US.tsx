import { useRef, useState } from "react";

type Range = (string | number | Date | undefined)[] | null | undefined;

export default function TimeRangeSaveGuard() {
  const [value, setValue] = useState<Range>(["09:00", "18:00"]);
  const [message, setMessage] = useState("");
  const attempts = useRef(0);

  return <section style={{ display: "grid", gap: 12 }}>
    <CTimeRange editMode="click" aria-label="Delivery window" format="HH:mm"
      rangeGrouping="endpoint" step={{ minute: 15 }} value={value}
      beforeCommit={async () => {
        attempts.current += 1;
        if (attempts.current === 1) {
          setMessage("Save rejected. Confirm again to retry.");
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
        setMessage("Delivery window saved.");
      }} />
    <p>Saved range{" "}<output aria-label="Saved range">{value?.length ? value.join(" – ") : "—"}</output></p>
    <p role="status" aria-label="Save status">{message}</p>
  </section>;
}
