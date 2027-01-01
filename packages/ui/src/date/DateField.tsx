"use client";
import { IconCalendar } from "@cedar-design/icons-react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useDirectPickerOpen } from "../_components/picker-field/use-direct-picker-open";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useConfig } from "../config-provider/context";
import { isFieldBodyClick } from "../_components/picker-field/open-trigger";
import type { InputFormAttributes } from "../_utils/input-form-attributes";
import { DatePanelOwner } from "./DatePanel";
import {
  Fragment,
  forwardRef,
  useId,
  useImperativeHandle,
  useContext,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type FocusEvent,
  type InputHTMLAttributes,
  type Ref,
  type ReactNode,
} from "react";
import { RangeFieldIndex } from "./use-date-panel";
import { dateRangeProps } from "../date-range/props";
import { dateProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { InternalTrigger } from "../trigger/Trigger";
import {
  FieldEditor,
  type FieldEditorHandle,
  type EditorOptions,
  type CommitGuard,
} from "../_components/FieldEditor";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { preservesLockedDateEndpoints, sameDateInput } from "./use-date-selection";
import { FieldDecorator } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import type { InputProps } from "../input/props";
import { InputFeedback } from "../input/InputFeedback";
import { InputGroupContext } from "../input/context";
import { useRangeFieldLabel, useFieldEmptyValues, useFormField, mergeDescription } from "../form/context";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const dateFieldLocale = { ...commonDefault, ...datePickerDefault, ...fieldPresentationDefault };
import {
  DatePicker,
  DateRangePicker,
  splitDateProps,
  type DatePickerProps,
} from "./DatePicker";
import { scopeDateOptions } from "./date-locale";
import {
  dateEventPayload,
  formatDateValue,
  outputDateValue,
  parseDateText,
  sameDateSelection,
} from "./date-value";
import { isDateSelectionValid } from "./date-rules";
import { datePopupPresentationOptions, datePresentationOptions, type DatePickerOptions, type DatePopupOptions, type DateRangePickerOptions } from "./presentation-options";
import type { DateSelection } from "./use-date-selection";

type NativeInput = InputHTMLAttributes<HTMLInputElement>;
type Decoration = Pick<
  InputProps,
  | "size"
  | "variant"
  | "status"
  | "hint"
  | "loading"
  | "loadingMode"
  | "prefix"
  | "suffix"
>;
export interface DateInstance {
  focus(index?: number): void;
  blur(): void;
}
export type DateRangeInstance = DateInstance;
export interface DateTriggerSlotProps {
  value: DateSelection;
  text: string;
  open: boolean;
  buttonProps: ComponentPropsWithRef<"button">;
}
export interface DateSuffixIconSlotProps {
  focus: boolean;
  popupOpen: boolean;
}
export interface DateProps
  extends
    Omit<DatePickerProps, "placeholder" | "prefix" | "onConfirm">,
    InputFormAttributes, Decoration {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  popupProps?: DatePopupOptions;
  popupContainer?: DatePopupOptions["popupContainer"];
  readOnly?: boolean;
  editMode?: EditorOptions<DateSelection>["editMode"];
  readPretty?: boolean;
  emptyText?: string;
  emptyValues?: readonly unknown[];
  beforeCommit?: CommitGuard<DateSelection>;
  renderRead?: (scope: { value: DateSelection; text: string }) => ReactNode;
  inputEditable?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  renderTrigger?: (scope: DateTriggerSlotProps) => ReactNode;
  renderSelected?: () => ReactNode;
  renderClearIcon?: InputProps["renderClearIcon"];
  renderSuffixIcon?: (scope: DateSuffixIconSlotProps) => ReactNode;
  placeholder?: string;
  separator?: string;
  openTriggerTarget?: "field" | "icon";
  datePickerProps?: DatePickerOptions;
}
export interface DateRangeProps extends Omit<
  DateProps,
  "placeholder" | "multiple" | "datePickerProps"
> {
  placeholder?: string | readonly string[];
  renderSeparator?: () => ReactNode;
  rangeGrouping?: "endpoint" | "part";
  dateRangePickerProps?: DateRangePickerOptions;
}

function Field({
  props,
  range,
  instanceRef,
}: {
  props: DateProps | DateRangeProps;
  range: boolean;
  instanceRef: Ref<DateInstance>;
}) {
  const {
    editMode,
    readPretty,
    emptyText,
    emptyValues,
    beforeCommit,
    renderRead,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    popupProps,
    popupContainer,
    inputEditable = true,
    clearable = true,
    onClear,
    renderTrigger,
    renderSelected,
    renderClearIcon,
    renderSuffixIcon,
    openTriggerTarget = "field",
    placeholder,
    separator,
    readOnly,
    size,
    variant,
    status,
    hint,
    loading,
    loadingMode,
    prefix,
    suffix,
    ...rest
  } = props;
  const { datePickerProps, dateRangePickerProps, renderSeparator, ...common } =
    rest as typeof rest &
      Pick<DateProps, "datePickerProps"> &
      Pick<DateRangeProps, "dateRangePickerProps" | "renderSeparator">;
  const { rootProps, panelProps } = splitDateProps(common);
  const panelOptions = range ? dateRangePickerProps : datePickerProps;
  const dayStartOfWeek = Object.hasOwn(panelProps, "dayStartOfWeek")
    ? panelProps.dayStartOfWeek
    : panelOptions?.dayStartOfWeek;
  const { className, style, id, onFocus, onBlur, onClick, inputAttrs: _removedInputAttrs, ...attrs } =
    rootProps as typeof rootProps & { inputAttrs?: unknown };
  const group = useContext(InputGroupContext);
  const config = useConfig();
  const { settings, controlId } = useFormField(id);
  useFieldEmptyValues(settings, emptyValues);
  const fieldStatus = status ?? group?.status ?? settings.status;
  const resolvedInvalid = attrs["aria-invalid"] ?? (fieldStatus === "danger" ? true : undefined);
  const resolvedVariant = variant ?? group?.variant ?? "outline";
  const resolvedSize = size ?? group?.size ?? settings.size ?? "md";
  const rangeLabel = useRangeFieldLabel(controlId);
  const groupLabel = range && !renderSelected ? rangeLabel : undefined;
  const { locale, t, i18nMessage } = useI18n(dateFieldLocale);
  const options = scopeDateOptions(
    { ...panelProps, dayStartOfWeek },
    locale,
    dayStartOfWeek ?? 0,
  );
  const [local, setLocal] = useState<DateSelection>(props.defaultValue);
  const controlled = props.value !== undefined,
    value = controlled ? props.value : local;
  const readonly = readOnly ?? props.readonly ?? group?.readOnly ?? settings.readOnly ?? false;
  const disabled = props.disabled ?? group?.disabled ?? settings.disabled ?? false;
  const locks = [0, 1].map((i) =>
    Array.isArray(disabled) ? !!disabled[i] : !!disabled,
  );
  const fieldDisabled = range ? locks.every(Boolean) : locks[0];
  const blocked = fieldDisabled || readonly;
  const mode = editMode ?? settings.editMode ?? "direct";
  const pretty = readPretty ?? settings.readPretty;
  const { open, setOpen, setReference, disabledByFieldset, canInteract: canInteractDirect } = useDirectPickerOpen(
    controlledOpen, defaultOpen, blocked || Boolean(pretty), onOpenChange, mode === "direct",
  );
  const editor = useRef<FieldEditorHandle>(null);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const openButton = useRef<HTMLButtonElement>(null);
  const rangeIndex = useState(0);
  const [active, setActive] = rangeIndex;
  const popupId = useId();
  const [focused, setFocused] = useState(false);
  const composing = useRef(false);
  useLayoutEffect(() => {
    if (disabledByFieldset) composing.current = false;
  }, [disabledByFieldset]);
  useImperativeHandle(instanceRef, () => ({
    focus(index = 0) {
      if (pretty) return;
      if (mode !== "direct") {
        editor.current?.requestOpen();
        return;
      }
      if (renderSelected || renderTrigger) {
        if (!openButton.current || openButton.current.disabled) return;
        if (range) {
          const endpoint = index === 1 ? 1 : 0;
          const other = endpoint === 0 ? 1 : 0;
          setActive(locks[endpoint] ? other : endpoint);
        }
        openButton.current.focus();
        return;
      }
      const input = inputs.current[index];
      (input && !input.disabled
        ? input
        : inputs.current.find((el) => el && !el.disabled)
      )?.focus();
    },
    blur() {
      openButton.current?.blur();
      inputs.current.forEach((el) => el?.blur());
      setOpen(false);
    },
  }));
  const editable =
    inputEditable &&
    !readonly &&
    !panelProps.multiple &&
    typeof props.format !== "function";
  const emptyPolicy = emptyValues ??
    settings.emptyValues ?? [null, undefined, ""];
  function isEmpty(candidate: DateSelection) {
    return (
      emptyPolicy.includes(candidate) ||
      (Array.isArray(candidate) && candidate.length === 0)
    );
  }
  const empty = isEmpty(value);
  const parts = empty ? [] : Array.isArray(value) ? value : [value];
  const texts = range
    ? [0, 1].map((i) => formatDateValue(parts[i], options))
    : [
        parts
          .map((v) => formatDateValue(v, options))
          .filter(Boolean)
          .join(separator ?? ", "),
      ];
  const revision = JSON.stringify([
    texts,
    editable,
    locks,
    disabledByFieldset,
    props.valueFormat,
    props.timeZone,
    locale,
    props.type,
  ]);
  const [draft, setDraft] = useState<{
    revision: string;
    texts: string[];
  } | null>(null);
  if (draft && draft.revision !== revision) setDraft(null);
  const display = draft?.revision === revision ? draft.texts : texts;
  function change(next: DateSelection) {
    if ((mode === "direct" && !canInteractDirect()) || sameDateSelection(next, value, options)) return;
    if (!controlled) setLocal(next);
    const { dates, texts } = dateEventPayload(next, options);
    props.onChange?.(next, dates, texts);
    settings.notify?.("change");
  }
  const committedInput = useRef<{
    value: DateSelection;
    revision: string;
    publish: (next: DateSelection, index: number, close: boolean) => boolean;
    clear: (next: DateSelection) => void;
  } | null>(null);
  useLayoutEffect(() => {
    committedInput.current = {
      value,
      revision,
      publish(next, index, close) {
        if (mode !== "direct" || !editable || locks[index] || !canInteractDirect() ||
            (range && !preservesLockedDateEndpoints(next, value, locks, options)) ||
            !isDateSelectionValid(next, options, range)) return false;
        change(next);
        if (close) setOpen(false);
        return true;
      },
      clear(next) {
        if (mode !== "direct" || !clearable || locks.some(Boolean) || !canInteractDirect()) return;
        setDraft(null);
        change(cloneEditorValue(next));
        setOpen(false);
        onClear?.();
        settings.notify?.("clear");
      },
    };
    return () => { committedInput.current = null; };
  });
  function currentInput(previousValue: DateSelection) {
    const current = committedInput.current;
    return current?.revision === revision && sameDateInput(current.value, previousValue) ? current : null;
  }
  function editText(index: number, text: string) {
    if (!editable || locks[index] || !canInteractDirect()) return;
    const next = [...display];
    next[index] = text;
    setDraft({ revision, texts: next });
  }
  function commit(index: number, close = true) {
    if (
      !draft ||
      !canInteractDirect() ||
      draft.revision !== revision ||
      composing.current ||
      !editable ||
      locks[index]
    )
      return;
    setDraft(null);
    const parsed = display.map((text, i) => {
      if (text === texts[i] || locks[i]) return parts[i];
      const date = parseDateText(text, options);
      return date && outputDateValue(date.toDate(), options);
    });
    const next = range ? parsed : parsed[0];
    if (!isDateSelectionValid(next, options, range)) return;
    const previousValue = cloneEditorValue(value);
    const { dates, texts: labels } = dateEventPayload(next, options);
    props.onSelect?.(cloneEditorValue(next), dates, labels);
    return currentInput(previousValue)?.publish(next, index, close) ?? false;
  }
  function openFromField(index: number) {
    if (!canInteractDirect()) return;
    if (commit(index, false) !== false) setOpen(true);
  }
  const type = props.type ?? "date";
  const hints =
    placeholder ??
    (range
      ? i18nMessage.datePicker.rangePlaceholder[type]
      : i18nMessage.datePicker.placeholder[type]);
  const placeholders = typeof hints === "string" ? [hints, hints] : [hints[0] ?? "", hints[1] ?? ""];
  const Picker = range ? DateRangePicker : DatePicker;
  function clearedValue(): DateSelection {
    if (!Object.hasOwn(props, "emptyValue")) return range ? [] : undefined;
    return typeof props.emptyValue === "function" ? props.emptyValue() : props.emptyValue;
  }
  const formattedText = empty
    ? ""
    : texts.filter(Boolean).join(separator ?? (range ? " ~ " : ", "));
  const summary = empty
    ? (emptyText ?? settings.emptyText ?? "-")
    : formattedText;
  const label = attrs["aria-label"];
  const labelledBy = attrs["aria-labelledby"] ?? settings.labelId;
  const description = mergeDescription(
    attrs["aria-describedby"],
    settings.descriptionId,
  );
  if (pretty)
    return (
      <div
        {...rootProps}
        id={controlId}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-describedby={description}
        className={fieldReadClass(resolvedSize, settings.size, config, className)}
      >
        {renderRead ? renderRead({ value, text: summary }) : summary}
      </div>
    );
  const showHint = !(settings.hasOuterLabel ?? settings.labelId) && Boolean(hint ?? group?.hint);
  if (mode !== "direct") {
    const dateBase = range ? "c-date-range-picker" : "c-date-picker";
    return (
      <div className={[dateBase, `${dateBase}--${mode}`, "c-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>
        <FieldEditor<DateSelection>
          editorRef={editor}
          id={controlId}
          referenceLoading={loading}
          options={{
            editMode: mode,
            size: resolvedSize,
            openTriggerTarget,
            open: controlledOpen,
            defaultOpen,
            onOpenChange,
            popupContainer,
            beforeCommit,
            placeholder: placeholders[0],
            "aria-label": label,
            "aria-labelledby": labelledBy,
            "aria-describedby": description,
          }}
          value={value}
          copyValue={cloneEditorValue}
          equal={sameDateInput}
          text={formattedText}
          blocked={blocked}
          referenceAriaDisabled={fieldDisabled ? true : attrs["aria-disabled"] ?? null}
          valid={(next) =>
            (!range || preservesLockedDateEndpoints(next, value, locks, options)) &&
            ((isEmpty(next) && !sameDateInput(next, value)) ||
              isDateSelectionValid(next, options, range, options.multiple))
          }
          clear={
            clearable && !locks.some(Boolean)
              ? clearedValue
              : undefined
          }
          confirmOncePerSelection
          publish={(next) => change(next)}
          publishShortcut={(next) => change(next)}
          renderField={(draft, update, pending, _confirm, _select, _readDraft, canInteract) => (
            <DatePanelOwner.Provider value={{ hosted: true, canInteract }}>
              <RangeFieldIndex.Provider value={rangeIndex}>
                <Picker
                  {...datePresentationOptions(panelOptions, range)}
                  {...panelProps}
                  value={isEmpty(draft) ? (range || options.multiple ? [] : null) : draft}
                  disabled={pending || disabled}
                  readonly={readonly}
                  disableConfirm
                  onChange={undefined}
                  onSelect={(next, dates, texts) => {
                    update(next);
                    props.onSelect?.(next, dates, texts);
                  }}
                />
              </RangeFieldIndex.Provider>
            </DatePanelOwner.Provider>
          )}
        />
      </div>
    );
  }
  function focusReference(event: FocusEvent<HTMLDivElement>, next: boolean) {
    if (event.currentTarget.contains(event.relatedTarget as Node)) return;
    if (renderSelected || renderTrigger) {
      setFocused(next);
      settings.notify?.(next ? "focus" : "blur");
    }
    if (next) onFocus?.(event);
    else onBlur?.(event);
  }
  const popupOptions = datePopupPresentationOptions(popupProps);
  const popup = (
    <div
      id={popupId}
      role="dialog"
      aria-label={t("datePicker.placeholder." + type)}
      className={["c-date-field-panel", range && "c-date-field-panel--range",
        type === "week" && "c-date-field-panel--week", !range && panelProps.showTime && "c-date-field-panel--time"]
        .filter(Boolean).join(" ")}
    >
      {open && (
        <DatePanelOwner.Provider value={{ hosted: false, canInteract: canInteractDirect }}>
          <RangeFieldIndex.Provider value={rangeIndex}>
            <Picker
              {...datePresentationOptions(panelOptions, range)}
              {...panelProps}
              value={empty ? (range || options.multiple ? [] : null) : value}
              disabled={disabled}
              readonly={readonly}
              disableConfirm={props.disableConfirm ?? false}
              onChange={change}
              onConfirm={() => {
                setOpen(false);
                if (renderTrigger && popupOptions.restoreFocus !== false) openButton.current?.focus({preventScroll: true});
              }}
            />
          </RangeFieldIndex.Provider>
        </DatePanelOwner.Provider>
      )}
    </div>
  );
  return (
    <InternalTrigger
      {...popupOptions}
      trigger="manual"
      fitPopupHeight=".c-date-panel__body"
      placement={popupOptions.placement ?? "bottom-start"}
      popupClass={["c-date-field-popover", popupOptions.popupClass]}
      popupContainer={popupContainer ?? popupOptions.popupContainer}
      open={open}
      disabled={blocked || disabledByFieldset}
      onOpenChange={setOpen}
      renderReference={renderTrigger ? ({bindReference}) => (
        <div ref={setReference} className={className} style={style}
          onFocus={event => focusReference(event, true)}
          onBlur={event => focusReference(event, false)}
          onClick={event => {
            onClick?.(event);
            if (!event.defaultPrevented && !blocked && !open && openButton.current?.contains(event.target as Node)) {
              openFromField(active);
            }
          }}>
          {renderTrigger({
            value, text: summary, open,
            buttonProps: bindReference({
              ref: openButton, id: controlId, type: "button" as const, disabled: blocked || disabledByFieldset,
              "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": description,
              "aria-haspopup": "dialog", "aria-expanded": open, "aria-controls": open ? popupId : undefined,
              "aria-invalid": resolvedInvalid, "aria-required": attrs["aria-required"],
              onKeyDown(event) {
                if (blocked || open || event.defaultPrevented || event.repeat || event.nativeEvent.isComposing ||
                    event.keyCode === 229 || event.key !== "ArrowDown") return;
                event.preventDefault();
                openFromField(active);
              },
            }),
          })}
        </div>
      ) : undefined}
      content={popup}
    >
      {renderTrigger ? undefined : <div
        ref={setReference}
        className={className}
        style={style}
        onFocus={event => focusReference(event, true)}
        onBlur={event => focusReference(event, false)}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || blocked || !isFieldBodyClick(event.target, openTriggerTarget)) return;
          openFromField(active);
        }}
      >
        <FieldDecorator
          decorativeHint
          className={"c-picker-field " + (range ? "c-date-range" : "c-date")}
          id={controlId}
          size={resolvedSize}
          variant={resolvedVariant}
          status={fieldStatus}
          disabled={disabledByFieldset || (range ? locks.every(Boolean) : !!locks[0])}
          readOnly={readonly}
          hint={showHint}
          loading={loading} loadingMode={loadingMode}
          filled={texts.some(Boolean)}
          focused={focused}
          composing={false}
          placeholder={placeholders[0]}
          prefix={prefix}
          suffix={
            <>
              {clearable &&
                texts.some(Boolean) &&
                !readonly &&
                !locks.some(Boolean) && (
                  <FieldClearButton
                    label={t("common.clear")}
                    renderIcon={renderClearIcon}
                    onClear={() => {
                      if (!canInteractDirect()) return;
                      const previousValue = cloneEditorValue(value);
                      const next = clearedValue();
                      currentInput(previousValue)?.clear(next);
                    }}
                  />
                )}
              <button
                type="button"
                ref={openButton}
                id={renderSelected ? controlId : undefined}
                className="c-picker-field__open-trigger"
                data-field-open-trigger=""
                disabled={blocked || disabledByFieldset}
                aria-label={renderSelected ? label ?? placeholders[0] : placeholders[0]}
                aria-labelledby={renderSelected ? labelledBy : undefined}
                aria-describedby={renderSelected ? description : undefined}
                aria-controls={renderSelected && open ? popupId : undefined}
                aria-haspopup="dialog"
                aria-expanded={open}
                onMouseDown={event => event.preventDefault()}
                onClick={() => openFromField(active)}
              >
                {renderSuffixIcon ? renderSuffixIcon({focus: focused, popupOpen: open}) : <IconCalendar aria-hidden="true" />}
              </button>
              {suffix}
              <InputFeedback status={settings.feedbackStatus} />
            </>
          }
        >
          <span
            className="c-picker-field__controls"
            data-form-composite={range && settings.hasOuterLabel && !renderSelected ? "" : undefined}
            role={groupLabel ? "group" : undefined}
            aria-labelledby={groupLabel}
          >
            {renderSelected ? renderSelected() : display.map((text, i) => {
              const native = attrs as NativeInput;
              const named = native["aria-label"];
              const explicitLabel = native["aria-labelledby"];
              const labelEndpoint =
                groupLabel && settings.labelTarget && named == null && explicitLabel == null;
              const labelledBy =
                explicitLabel ?? (named == null && !range ? settings.labelId : undefined);
              return (
                <Fragment key={i}>
                  {i > 0 && (
                    <span className="c-picker-field__separator">
                      {renderSeparator ? renderSeparator() : separator ?? " ~ "}
                    </span>
                  )}
                  {labelEndpoint && (
                    <span hidden id={controlId + "-endpoint-" + i}>
                      {i18nMessage.fieldPresentation?.[
                        i ? "rangeEnd" : "rangeStart"
                      ] ?? placeholders[i]}
                    </span>
                  )}
                  <input
                    {...native}
                    ref={(el) => {
                      inputs.current[i] = el;
                    }}
                    id={i ? controlId + "-" + i : controlId}
                    className="c-picker-field__input"
                    role="combobox"
                    autoComplete="off"
                    aria-expanded={open}
                    aria-haspopup="dialog"
                    aria-controls={
                      open
                        ? popupId
                        : native["aria-controls"]
                    }
                    aria-label={named}
                    aria-labelledby={
                      labelEndpoint
                        ? groupLabel + " " + controlId + "-endpoint-" + i
                        : labelledBy
                    }
                    aria-describedby={description}
                    aria-invalid={native["aria-invalid"] ?? (fieldStatus === "danger" ? true : undefined)}
                    placeholder={placeholders[i]}
                    value={text}
                    readOnly={!editable}
                    disabled={locks[i]}
                    onFocus={() => {
                      setActive(i);
                      if (!focused) {
                        setFocused(true);
                        settings.notify?.("focus");
                      }
                    }}
                    onBlur={(e) => {
                      if (
                        inputs.current.includes(
                          e.relatedTarget as HTMLInputElement,
                        )
                      )
                        return;
                      commit(i);
                      composing.current = false;
                      setDraft(null);
                      setFocused(false);
                      settings.notify?.("blur");
                    }}
                    onCompositionStart={(e) => {
                      native.onCompositionStart?.(e);
                      composing.current = true;
                    }}
                    onCompositionEnd={(e) => {
                      native.onCompositionEnd?.(e);
                      composing.current = false;
                      editText(i, e.currentTarget.value);
                    }}
                    onChange={(e) => {
                      editText(i, e.currentTarget.value);
                    }}
                    onKeyDown={(e) => {
                      native.onKeyDown?.(e);
                      if (e.defaultPrevented) return;
                      if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229) {
                        if (e.key === "Escape") e.stopPropagation();
                        return;
                      }
                      if (e.key === "Enter" && draft) {
                        e.preventDefault();
                        commit(i);
                      }
                      if (e.key === "ArrowDown" && !open) {
                        e.preventDefault();
                        setOpen(true);
                      }
                      if (e.key === "Escape") {
                        if (!open && draft?.revision !== revision) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDraft(null);
                        setOpen(false);
                      }
                    }}
                  />
                </Fragment>
              );
            })}
          </span>
        </FieldDecorator>
      </div>}
    </InternalTrigger>
  );
}
const DateInput = forwardRef<DateInstance, DateProps>((props, ref) => (
  <Field props={props} range={false} instanceRef={ref} />
));
const RangeInput = forwardRef<DateInstance, DateRangeProps>((props, ref) => (
  <Field props={props} range instanceRef={ref} />
));
export const DateField = Object.assign(withPropsDefaults<DateProps, DateInstance>(DateInput, dateProps), { Picker: DatePicker });
export const DateRangeField = Object.assign(withPropsDefaults<DateRangeProps, DateRangeInstance>(RangeInput, dateRangeProps), {
  Picker: DateRangePicker,
});
