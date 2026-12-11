import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { cloneDeep, isEqual } from "lodash-es";
import { cloneSchedulerEvent, type SchedulerEvent, type SchedulerTransactionAction } from "./core";

export interface HistoryEntry { before: SchedulerEvent[]; after: SchedulerEvent[] }
const snapshot = (events: readonly SchedulerEvent[]) => cloneDeep(events.map(cloneSchedulerEvent));

export function useSchedulerHistory(events: readonly SchedulerEvent[], enabled: boolean, limit: number) {
  const undo = useRef<HistoryEntry[]>([]);
  const redo = useRef<HistoryEntry[]>([]);
  const awaiting = useRef<{ expected: SchedulerEvent[]; accept(): void } | undefined>(undefined);
  const baseline = useRef<SchedulerEvent[] | undefined>(undefined);
  const [buttons, setButtons] = useState({ undo: false, redo: false });
  const max = Number.isInteger(limit) && limit > 0 ? limit : 20;

  function refresh() {
    const next = { undo: !awaiting.current && !!undo.current.length, redo: !awaiting.current && !!redo.current.length };
    setButtons(current => current.undo === next.undo && current.redo === next.redo ? current : next);
  }
  useLayoutEffect(() => () => {
    awaiting.current = undefined;
  }, []);
  useLayoutEffect(() => {
    if (!enabled) {
      undo.current = [];
      redo.current = [];
      awaiting.current = undefined;
      baseline.current = undefined;
    } else {
      const current = snapshot(events);
      if (awaiting.current && isEqual(awaiting.current.expected, current)) {
        awaiting.current.accept();
        awaiting.current = undefined;
      } else if (baseline.current && !isEqual(baseline.current, current)) {
        undo.current = [];
        redo.current = [];
        awaiting.current = undefined;
      }
      baseline.current = current;
      undo.current = undo.current.slice(-max);
      redo.current = redo.current.slice(-max);
    }
    refresh();
  }, [events, enabled, max]);

  function discardProposal() {
    if (!awaiting.current) return;
    awaiting.current = undefined;
    refresh();
  }

  function record(before: readonly SchedulerEvent[], after: SchedulerEvent[], action: SchedulerTransactionAction, controlled: boolean) {
    if (!enabled) return;
    const entry = { before: snapshot(before), after: snapshot(after) };
    if (isEqual(entry.before, entry.after)) return;
    function accept() {
      if (action === "undo") redo.current.push(undo.current.pop()!);
      else if (action === "redo") undo.current.push(redo.current.pop()!);
      else { undo.current.push(entry); redo.current = []; }
      undo.current = undo.current.slice(-max);
      redo.current = redo.current.slice(-max);
    }
    if (controlled) awaiting.current = { expected: entry.after, accept };
    else {
      accept();
      awaiting.current = undefined;
      baseline.current = entry.after;
    }
    refresh();
  }
  function target(action: "undo" | "redo") {
    if (!enabled || awaiting.current) return undefined;
    return action === "undo" ? undo.current.at(-1)?.before : redo.current.at(-1)?.after;
  }
  return { buttons, discardProposal, record, target };
}
