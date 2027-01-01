import { useEffect, useRef, useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const devices = [
  { label: "Asynchronous devices", value: "remote" },
  { label: "Device A", value: "a" },
  { label: "Deactivate device", value: "locked", disabled: true },
];

export default function AsyncSelection() {
  const [value, setValue] = useState<RadioValue | null>("remote");
  const [options, setOptions] = useState<typeof devices>([]);
  const [manual, setManual] = useState(false);
  const [loading, setLoading] = useState(false);
  const [applied, setApplied] = useState(0);
  const [ignored, setIgnored] = useState(0);
  const [changes, setChanges] = useState(0);
  const [pending, setPending] = useState(0);
  const queued = useRef<Array<() => void>>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const version = useRef(0);
  const sequence = useRef(0);

  useEffect(() => () => {
    clearTimeout(timer.current);
    queued.current = [];
    version.current++;
  }, []);

  function cancel() {
    clearTimeout(timer.current);
    version.current++;
    setLoading(false);
  }

  function remove() {
    cancel();
    setOptions([]);
  }

  function load() {
    cancel();
    const ticket = version.current;
    const id = ++sequence.current;
    setLoading(true);
    function complete() {
      if (ticket !== version.current) {
        setIgnored(count => count + 1);
        return;
      }
      setApplied(id);
      setOptions(devices);
      setLoading(false);
    }
    if (manual) {
      queued.current.push(complete);
      setPending(queued.current.length);
    } else {
      timer.current = setTimeout(complete, 800);
    }
  }

  function settle(latest: boolean) {
    const complete = latest ? queued.current.pop() : queued.current.shift();
    setPending(queued.current.length);
    complete?.();
  }

  return <CSpace className="radio-async-demo" direction="column">
    <p>The selected value persists when options load or are removed: {value}</p>
    <CCheckbox editMode="direct" checked={manual} onChange={next => {
      setManual(next === true);
      remove();
    }}>Manual responses</CCheckbox>
    <CSpace wrap>
      <CButton size="sm" onClick={load}>Load options</CButton>
      <CButton size="sm" onClick={remove}>Remove option</CButton>
      <CButton size="sm" onClick={() => setValue("a")}>Set to device A</CButton>
      <CButton size="sm" onClick={() => setValue(null)}>Clear selection</CButton>
      <CButton size="sm" disabled={!pending} onClick={() => settle(false)}>Return earliest load</CButton>
      <CButton size="sm" disabled={!pending} onClick={() => settle(true)}>Return latest load</CButton>
    </CSpace>
    <p aria-live="polite">{loading ? "Loading. Remove the option to cancel." : "The selected value and keyboard focus are retained after loading."}</p>
    <CRadio.Group editMode="direct" value={value} options={options}
      onChange={(next) => {
          setValue(next);
          setChanges(count => count + 1);
        }} />
    <p>User changes: {changes}</p>
    <p role="status">Applied: {applied} · Ignored: {ignored} · Pending: {pending}</p>
  </CSpace>;
}
