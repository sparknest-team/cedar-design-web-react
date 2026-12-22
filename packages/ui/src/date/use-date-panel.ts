import { cloneEditorValue } from "../_components/clone-editor-value";
import type { DateTimePickerOptions } from "./DateTimeColumns";
import { createContext, useContext, useRef, useState } from "react";
import { normalizeDateRange } from "./normalize-date-range";
import { currentDateValue } from "./date-current";
import { type DateRules } from "./date-rules";
import { dateEventPayload, parseDateValue } from "./date-value";
import { useDateSelection, type DateSelection } from "./use-date-selection";
import { useDatePanelTools, type DateShortcut } from "./use-date-panel-tools";

type Payload = ReturnType<typeof dateEventPayload>;
type DateEvent = (
  value: DateSelection,
  dates: Payload["dates"],
  texts: Payload["texts"],
) => void;
export interface DatePanelOptions extends DateRules {
  dayStartOfWeek?: number;
  abbreviation?: boolean;
  timePickerProps?: DateTimePickerOptions;
  exchangeTime?: boolean;
  value?: DateSelection;
  defaultValue?: DateSelection;
  range?: boolean;
  rangeGrouping?: "endpoint" | "part";
  multiple?: boolean;
  readonly?: boolean;
  disabled?: boolean | readonly boolean[];
  emptyValue?: () => DateSelection;
  disableConfirm?: boolean;
  showNowButton?: boolean;
  pickerValue?: DateSelection;
  defaultPickerValue?: DateSelection;
  previewShortcut?: boolean;
  onSelect?: DateEvent;
  onValueChange?: (value: DateSelection) => void;
  onChange?: DateEvent;
  onConfirm?: DateEvent;
  onPickerValueUpdate?: (value: DateSelection) => void;
  onPickerValueChange?: DateEvent;
  onSelectShortcut?: (shortcut: DateShortcut) => void;
}
export const RangeFieldIndex = createContext<readonly [number, (index:number) => void] | undefined>(undefined);

export function useDatePanel(options: DatePanelOptions, canInteract?: () => boolean) {
  const localIndex = useState(0);
  const [fieldIndex, setFieldIndex] = useContext(RangeFieldIndex) ?? localIndex;
  const [pendingNow, setPendingNow] = useState(false);
  const nowAwaitingConfirmation = useRef(false);
  function requireNowConfirmation(required: boolean) {
    // Selection callbacks may choose again before React renders the footer.
    nowAwaitingConfirmation.current = required;
    setPendingNow(required);
  }
  const [local, setLocal] = useState<DateSelection>(
    () =>
      options.defaultValue ??
      (options.range || options.multiple ? [] : undefined),
  );
  const controlled = Object.hasOwn(options, "value");
  const disabledParts =
    typeof options.disabled === "boolean" ? undefined : options.disabled;
  const blocked = Boolean(
    options.readonly ||
    (disabledParts ? disabledParts.every(Boolean) : options.disabled),
  );
  function emit(handler: DateEvent | undefined, value: DateSelection) {
    if (!handler) return;
    const { dates, texts } = dateEventPayload(value, options);
    handler(value, dates, texts);
  }
  const endpointMode = options.range && options.rangeGrouping === "endpoint";
  const isPeriodRange = Boolean(
    options.range &&
      (options.type === "year" || options.type === "month" || options.type === "quarter"),
  );
  const allowReversedRangeDraft = Boolean(
    pendingNow || endpointMode || isPeriodRange,
  );
  const selection = useDateSelection({
    rules: options,
    canInteract,
    value: controlled ? options.value : local,
    blocked,
    range: options.range,
    multiple: options.multiple,
    disabledParts,
    allowReversedDraft: allowReversedRangeDraft,
    onReset: () => requireNowConfirmation(false),
    canCommitImmediately: () => options.disableConfirm !== false && !nowAwaitingConfirmation.current,
    emptyValue: options.emptyValue,
    onSelect: (value) => emit(options.onSelect, value),
    onCommit: (value) => {
      if (!controlled) setLocal(value);
      options.onValueChange?.(cloneEditorValue(value));
      emit(options.onChange, value);
    },
    onConfirm: (value) => { requireNowConfirmation(false); emit(options.onConfirm, value); },
  });
  function stageSelection(value: DateSelection) {
    const awaiting = nowAwaitingConfirmation.current;
    return selection.select(value, true, awaiting || allowReversedRangeDraft);
  }
  const tools = useDatePanelTools({
    ...options,
    blocked,
    canInteract,
    value: selection.draft,
    valid: selection.valid,
    select: stageSelection,
    onShortcut: (shortcut) => options.onSelectShortcut?.(shortcut),
    onNavigate: (value) => {
      options.onPickerValueUpdate?.(cloneEditorValue(value));
      emit(options.onPickerValueChange, value);
    },
  });
  function select(value: DateSelection) {
    tools.endPreview();
    return stageSelection(value);
  }
  const showNow = !options.range && !options.multiple && options.showNowButton !== false;
  function nowCandidate(draft: DateSelection) {
    const now = currentDateValue(options);
    if (!options.range) return { value: now, index: fieldIndex };
    const active = disabledParts?.[fieldIndex] ? 1 - fieldIndex : fieldIndex;
    const next = Array.isArray(draft) ? [draft[0],draft[1]] : [undefined,undefined];
    next[active] = now;
    if (options.rangeGrouping === "part" && !disabledParts?.some(Boolean)) {
      const start = parseDateValue(next[0], options);
      const end = parseDateValue(next[1], options);
      if (start && end && start.isAfter(end.valueOf())) {
        const swapIndex = !options.showTime || options.exchangeTime !== false;
        return { value: normalizeDateRange(next, options), index: swapIndex ? 1 - active : active };
      }
    }
    return { value: next, index: active };
  }
  function canSelectNow(candidate: DateSelection) {
    return showNow && !blocked && (options.range ? selection.editable(candidate,true) : selection.valid(candidate));
  }
  const draft = selection.draft;
  const start = allowReversedRangeDraft && Array.isArray(draft) && parseDateValue(draft[0], options);
  const end = allowReversedRangeDraft && Array.isArray(draft) && parseDateValue(draft[1], options);
  return {
    tools, selection, select, blocked, showNow, setFieldIndex, fieldIndex,
    showConfirm: options.disableConfirm === false || pendingNow,
    rangeOrderError: !!(start && end && start.isAfter(end.valueOf())),
    nowDisabled: !canSelectNow(nowCandidate(draft).value),
    selectNow() {
      const candidate = nowCandidate(selection.readDraft());
      if (!canSelectNow(candidate.value)) return false;
      tools.endPreview();
      const previous = nowAwaitingConfirmation.current;
      requireNowConfirmation(!!options.range);
      const accepted = stageSelection(candidate.value);
      if (!accepted) requireNowConfirmation(previous);
      if (accepted && options.range) setFieldIndex(candidate.index);
      return accepted;
    },
  };
}
