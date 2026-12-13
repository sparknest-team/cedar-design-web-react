"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useContext, useMemo } from "react";
import type { SyntheticEvent } from "react";
import { FormFieldContext } from "./context";
import type { ComponentSize, SemanticStatus } from "../_utils/constant";
import type { FeedbackEntry, FeedbackStatus } from "./nested-feedback";
import type { ValidateTrigger } from "./validate-trigger";

export type FormItemEventHandler = {
  [K in ValidateTrigger as `on${Capitalize<K>}`]?: (event?: Event | SyntheticEvent) => void;
};

export interface FormItemControlOptions {
  size?: ComponentSize;
  status?: SemanticStatus;
  disabled?: boolean;
  readOnly?: boolean;
  error?: boolean;
  uninject?: boolean;
}

export function useFormItem(options: FormItemControlOptions = {}) {
  const inherited = useContext(FormFieldContext);
  const state = options.uninject ? undefined : inherited;
  const notify = state?.notify;
  const report = state?.reportFeedback;
  const feedbackSource = useMemo(() => ({
    report,
    id: Symbol("custom-control"),
    entries: new Map<string, Map<symbol, FeedbackEntry>>(),
  }), [report]);
  useLayoutEffect(() => () => {
    feedbackSource.entries.clear();
    feedbackSource.report?.(feedbackSource.id);
  }, [feedbackSource]);

  const formItemCtx = useMemo(() => {
    if (!notify) return {};
    const eventHandlers: FormItemEventHandler = {
      onChange: () => notify("change"),
      onInput: () => notify("input"),
      onFocus: () => notify("focus"),
      onBlur: () => notify("blur"),
      onClear: () => notify("clear"),
    };
    return {
      eventHandlers, disabled: !!state.disabled, readonly: !!state.readOnly, size: state.size, status: state.status,
      error: !!state.invalid, feedback: state.feedbackStatus, hasOuterLabel: Boolean(state.hasOuterLabel ?? state.labelId),
      updateValidateState(field: string, value: {status: FeedbackStatus | ""; message: string}, owner = feedbackSource.id) {
        const sources = feedbackSource.entries.get(field) ?? new Map<symbol, FeedbackEntry>();
        sources.delete(owner);
        if (value.status || value.message) sources.set(owner, {field, status: value.status || undefined, message: value.message});
        if (sources.size) feedbackSource.entries.set(field, sources);
        else feedbackSource.entries.delete(field);
        report?.(feedbackSource.id, [...feedbackSource.entries.values()].flatMap(group => [...group.values()]));
      },
    };
  }, [state, notify, report, feedbackSource]);
  return {
    formItemCtx,
    mergedSize: options.size ?? state?.size,
    mergedStatus: options.status ?? state?.status,
    mergedDisabled: options.disabled ?? state?.disabled ?? false,
    mergedReadonly: options.readOnly ?? state?.readOnly ?? false,
    mergedError: options.error ?? state?.invalid ?? false,
    feedback: formItemCtx.feedback,
    eventHandlers: formItemCtx.eventHandlers,
  };
}
