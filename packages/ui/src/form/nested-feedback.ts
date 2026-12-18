import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useMemo, useState } from "react";
export type FeedbackStatus = "success" | "warning" | "danger" | "validating";
export interface FeedbackEntry { field: string; status?: FeedbackStatus; message?: string; explicit?: boolean }
export type ReportFeedback = (source: symbol, entries?: readonly FeedbackEntry[]) => void;
export const ranks = {success:1, warning:2, danger:3, validating:4};
export function useNestedFeedback(field: string | undefined, status: FeedbackStatus | "" | undefined, message: string | undefined,
  delegate: boolean, parent?: ReportFeedback, explicit?: boolean) {
  const [source] = useState(() => Symbol("form-item"));
  const [children, setChildren] = useState(() => new Map<symbol, readonly FeedbackEntry[]>());
  const report = useCallback<ReportFeedback>((owner, value) => {
    setChildren(previous => {
      if ((!value?.length && !previous.has(owner)) || previous.get(owner) === value) return previous;
      const next = new Map(previous);
      if (value?.length) next.set(owner, value);
      else next.delete(owner);
      return next;
    });
  }, []);
  const entries = useMemo(() => {
    const own: FeedbackEntry[] = status || message ? [{field:field ?? "", status:status || undefined, message, explicit}] : [];
    const all = own.concat(...children.values());
    const fields = new Map<string, FeedbackEntry>();
    for (const entry of all) {
      const previous = fields.get(entry.field);
      if (!previous?.status || (entry.status && ranks[entry.status] >= ranks[previous.status])) {
        const mergedExplicit = entry.status === previous?.status ? Boolean(entry.explicit || previous?.explicit) : entry.explicit;
        fields.set(entry.field, mergedExplicit === entry.explicit ? entry : { ...entry, explicit: mergedExplicit });
      }
    }
    return [...fields.values()];
  }, [field, status, message, explicit, children]);
  useLayoutEffect(() => { parent?.(source, delegate ? entries : undefined); }, [parent, source, delegate, entries]);
  useLayoutEffect(() => () => parent?.(source), [parent, source]);
  return {report, entries};
}
