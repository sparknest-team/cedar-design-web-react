"use client";
import { IconQuestionCircle } from "@cedar-design/icons-react/icon-question-circle";
import { useConfig } from "../config-provider/context";
import { formProps, formItemProps } from "./props";
import { observeValidation } from "./observe-validation";
import { useNativeLabel } from "./use-native-label";
import { focusExplicitSlider } from "./focus-explicit-label";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { popupClassName, type PopupClassValue } from "../trigger/class-value";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createElement, createContext, forwardRef, useReducer, useImperativeHandle, useInsertionEffect, useRef, useCallback, useContext, useId, useMemo, useState,
  type CSSProperties, type FormHTMLAttributes, type HTMLAttributes, type ReactNode } from "react";
import type { FormScrollOptions } from "./scroll-options";
export type { FormScrollOptions } from "./scroll-options";
import { offsetPixels } from "../_utils/offset-pixels";
import { scrollField } from "./scroll";
import { Tooltip } from "../tooltip";
import { Col } from "../col";
import { Row, type RowProps } from "../row";
import { justify, useLabelMeasurement, useLabelWidths, type FormLayoutProps } from "./layout";
export type { FormLabelAlign, FormContentAlign, FormLayoutProps, FormColProps, FormLabelFlex } from "./layout";
import { useNestedFeedback, ranks, type FeedbackStatus } from "./nested-feedback";
import { fieldValue, snapshotField, withFieldValue } from "./field-path";
import { isEqual } from "lodash-es";
import { hasFormValidateTrigger, type FormValidateTrigger } from "./validate-trigger";
export type { FormValidateTrigger } from "./validate-trigger";
import { FormLayoutContext, FormFieldContext, type FormFieldSettings, type FormLayout, type OpenEditor } from "./context";
import type { SemanticStatus } from "../_utils/constant";

import { useI18n } from "../locale/runtime";
import { formDefault } from "../locale/defaults/form";
import { validateItem, type FormRule, type FormRules, type FormValidatedError } from "./rules";
export type { FormRule, FormRules, FormValidatedError, FormFieldRule } from "./rules";
export type FormValidateErrors<E extends Pick<FormValidatedError, "field" | "message"> = FormValidatedError> = Record<string, E> | undefined;
export type FormItemAsteriskPosition = "start" | "end";
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating";
export function mapFormValidateStatusToSemanticStatus(
  validateStatus?: FormItemValidateStatus | "",
  options?: { explicit?: boolean },
): SemanticStatus | undefined {
  if (validateStatus === "danger") return "danger";
  if (validateStatus === "warning") return "warning";
  if (validateStatus === "success") return options?.explicit !== false ? "success" : undefined;
  return undefined;
}
export type FormSubmitError = FormValidatedError | FormEditingError;
export type FormValidateStatus = FormItemValidateStatus;
type Callback = (errors: FormValidateErrors) => void;
type SubmitEvent = Parameters<NonNullable<FormHTMLAttributes<HTMLFormElement>["onSubmit"]>>[0];
export interface FormEditingError { field: "editing"; message: string }
interface SubmitResult { values: Record<string, unknown>; errors: FormValidateErrors }
export interface FormFieldData {
  value?: unknown;
  status?: "success" | "warning" | "danger" | "validating" | "";
  message?: string;
}
export interface FormInstance extends HTMLFormElement {
  validate(callback?: Callback): Promise<FormValidateErrors>;
  validateField(field: string | string[], callback?: Callback): Promise<FormValidateErrors>;
  scrollToField(field: string, options?: FormScrollOptions): void;
  resetFields(field?: string | string[]): void;
  setFields(data: Record<string, FormFieldData>): void;
  clearValidate(field?: string | string[]): void;
}
function fieldContainerId(prefix: string | undefined, field: string) {
  const path = field.replace(/[[.]/g, "_").replace(/\]/g, "");
  return prefix ? prefix + "-" + path : path;
}
function validationBaseline(model: Record<string, unknown> | undefined) {
  return { model, snapshot: snapshotField(model) };
}
type ValidationBaseline = ReturnType<typeof validationBaseline>;
function matchesBaseline(baseline: ValidationBaseline, model: Record<string, unknown> | undefined) {
  return baseline.model === model && isEqual(baseline.snapshot, model);
}

interface RegisteredField {
  field: string;
  getScrollTarget(): HTMLElement | null;
  validate(baseline?: ValidationBaseline): Promise<FormValidatedError | undefined>;
  validateDraft(value: unknown, signal: AbortSignal): Promise<boolean>;
  reconcileValidation(): void;
  baseline(): unknown;
  setFeedback(data: FormFieldData): void;
  pauseValidation(): void;
  clear(): void;
}
const ValidationContext = createContext<FormLayoutProps & ReturnType<typeof useLabelWidths> & {
  id?: string;
  itemDivider?: boolean;
  autoLabelWidth?: boolean;
  model?: Record<string, unknown>;
  readModel(): Record<string, unknown> | undefined;
  getOwnerDocument(): Document | undefined;
  rules?: FormRules;
  register(item: RegisteredField): () => void;
} | null>(null);

export type { FormLayout } from "./context";
export interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "size" | "onSubmit">, FormFieldSettings, FormLayoutProps {
  model?: Record<string, unknown>;
  itemDivider?: boolean;
  autoLabelWidth?: boolean;
  onModelChange?: (model: Record<string, unknown>) => void;
  scrollToError?: "start" | "end";
  scrollToErrorOffsetY?: string | number;
  rules?: FormRules;
  onSubmit?: (result: SubmitResult, event: SubmitEvent) => void;
  onSubmitSuccess?: (values: Record<string, unknown>, event: SubmitEvent) => void;
  onSubmitFailed?: (result: {values: Record<string, unknown>; errors: Record<string, FormSubmitError>}, event: SubmitEvent) => void;
  layout?: FormLayout;
}
export interface FormItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "size">, FormFieldSettings, FormLayoutProps {
  layout?: FormLayout;
  field?: string;
  rules?: FormRule | FormRule[];
  rowProps?: RowProps;
  rowClass?: PopupClassValue;
  contentClass?: PopupClassValue;
  labelComponent?: string;
  feedback?: boolean;
  contentFlex?: boolean;
  hideAsterisk?: boolean;
  asteriskPosition?: FormItemAsteriskPosition;
  label?: ReactNode;
  htmlFor?: string;
  help?: ReactNode;
  extra?: ReactNode;
  noStyle?: boolean;
  hideLabel?: boolean;
  required?: boolean;
  tooltip?: string;
  showColon?: boolean;
  validateTrigger?: FormValidateTrigger | readonly FormValidateTrigger[];
  validateStatus?: FormItemValidateStatus;
}
const REQUIRED_SYMBOL_PATH =
  "M583.338667 17.066667c18.773333 0 34.133333 15.36 34.133333 34.133333v349.013333l313.344-101.888a34.133333 34.133333 0 0 1 43.008 22.016l42.154667 129.706667a34.133333 34.133333 0 0 1-21.845334 43.178667l-315.733333 102.4 208.896 287.744a34.133333 34.133333 0 0 1-7.509333 47.786666l-110.421334 80.213334a34.133333 34.133333 0 0 1-47.786666-7.509334L505.685333 706.218667 288.426667 1005.226667a34.133333 34.133333 0 0 1-47.786667 7.509333l-110.421333-80.213333a34.133333 34.133333 0 0 1-7.509334-47.786667l214.186667-295.253333L29.013333 489.813333a34.133333 34.133333 0 0 1-22.016-43.008l42.154667-129.877333a34.133333 34.133333 0 0 1 43.008-22.016l320.512 104.106667L412.672 51.2c0-18.773333 15.36-34.133333 34.133333-34.133333h136.533334z";

function renderRequiredSymbol(className: string) {
  return (
    <strong className={className} aria-hidden="true">
      <svg fill="currentColor" viewBox="0 0 1024 1024" width="1em" height="1em">
        <path d={REQUIRED_SYMBOL_PATH} />
      </svg>
    </strong>
  );
}

const ItemRoot = forwardRef<HTMLDivElement, FormItemProps>(function FormItem({
  layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, field, label, htmlFor, labelComponent = "label", feedback: showFeedback,
  labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex,
  rowClass, rowProps, contentClass, contentFlex = true, hideAsterisk, asteriskPosition = "start",
  help: explicitHelp, rules, extra, noStyle, hideLabel, required, tooltip, showColon, validateStatus, validateTrigger = "change", children, className, ...attrs
}, ref) {
  const { prefixCls = "c" } = useConfig();
  const itemBase = prefixCls + "-form-item";
  const labelBase = itemBase + "-label";
  const parent = useContext(FormFieldContext);
  const form = useContext(ValidationContext);
  const wrapper = useRef<HTMLDivElement>(null);
  const scrollTarget = useRef<HTMLDivElement>(null);
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(ref, () => noStyle ? null : wrapper.current, [noStyle]);
  const baselines = useRef(new Map<string, unknown>());
  const [feedback, setFeedback] = useState<FormFieldData & { explicit?: boolean }>();
  const [pendingValidation, setPendingValidation] = useState<symbol>();
  const [error, setError] = useState<FormValidatedError>();
  const nextRules = rules ?? (field ? form?.rules?.[field] : undefined);
  const [ruleState, setRuleState] = useState(() => ({source: nextRules, snapshot: snapshotField(nextRules)}));
  const {source} = ruleState;
  const equivalentRules = Array.isArray(source) && Array.isArray(nextRules) &&
    source.length === nextRules.length && source.every((rule, index) => rule === nextRules[index]);
  if ((source !== nextRules && !equivalentRules) || !isEqual(ruleState.snapshot, nextRules)) {
    setRuleState({source: nextRules, snapshot: snapshotField(nextRules)});
  }
  const { i18nMessage } = useI18n(formDefault);
  const validateMessages = i18nMessage.form?.validateMessages;
  const requiredMark = Boolean(required || (Array.isArray(source) ? source.some(rule => rule?.required) : source?.required));
  const registerField = form?.register;
  const model = form?.model;
  const readModel = form?.readModel;
  const textLabel = typeof label === "string" ? label : "";
  const empties = emptyValues ?? parent.emptyValues;
  const fieldEmptyValues = useRef(new Set<() => readonly unknown[] | undefined>());
  const registerEmptyValues = useCallback((read: () => readonly unknown[] | undefined) => {
    fieldEmptyValues.current.add(read);
    return () => { fieldEmptyValues.current.delete(read); };
  }, []);

  const registered = useRef<RegisteredField | undefined>(undefined);
  const pausedField = useRef<{ field: string } | undefined>(undefined);
  const staleValidation = useRef<symbol | undefined>(undefined);
  const queued = useRef<{field: string; trigger: FormValidateTrigger}[]>([]);
  const [, scheduleValidation] = useReducer((version: number) => version + 1, 0);
  const notify = useCallback((trigger: FormValidateTrigger) => {
    if (!field || pausedField.current?.field === field || !registerField || !hasFormValidateTrigger(validateTrigger, trigger)) return;
    queued.current.push({field, trigger});
    scheduleValidation();
  }, [field, registerField, validateTrigger]);
  useInsertionEffect(() => {
    if (field && model && !baselines.current.has(field)) {
      baselines.current.set(field, snapshotField(fieldValue(model, field)));
    }
  }, [field, model]);
  // Activity disconnects layout effects while keeping this field available to Form commands.
  useInsertionEffect(() => {
    const {source} = ruleState;
    if (!registerField || !field) return;
    let run = 0;
    const readFieldModel = () => field ? readModel?.() : undefined;
    let pendingRun: { id: symbol; baseline: ValidationBaseline } | undefined;
    const check = async (candidate?: {value: unknown}, signal?: AbortSignal, baseline = validationBaseline(readFieldModel())) => {
      const version = ++run;
      if (pausedField.current?.field === field) return { current: !signal?.aborted, error: undefined };
      const hasRules = required || (Array.isArray(source) ? source.length > 0 : !!source);
      const pending = Symbol();
      const currentModel = baseline.model;
      if (hasRules) {
        pendingRun = { id: pending, baseline };
        setPendingValidation(pending);
      }
      const discardPending = () => setPendingValidation(previous => previous === pending ? undefined : previous);
      signal?.addEventListener("abort", discardPending, { once: true });
      try {
        const error = await validateItem({model: currentModel, field, label: textLabel, rules: source, required, validateMessages, emptyValues: Array.from(fieldEmptyValues.current).at(-1)?.() ?? empties, candidate});
        const current = run === version && !signal?.aborted && matchesBaseline(baseline, readFieldModel());
        if (current) {
          setFeedback(hasRules && !error ? { status: "success", explicit: false } : undefined);
          setError(error);
        }
        return { current, error };
      } finally {
        signal?.removeEventListener("abort", discardPending);
        if (hasRules) {
          discardPending();
          if (pendingRun?.id === pending) pendingRun = undefined;
        }
      }
    };
    const item: RegisteredField = {
      field,
      getScrollTarget: () => scrollTarget.current,
      async validate(baseline) { return (await check(undefined, undefined, baseline)).error; },
      async validateDraft(value, signal) {
        const result = await check({value}, signal);
        return result.current && !result.error;
      },
      reconcileValidation() {
        const previous = pendingRun;
        if (previous && !matchesBaseline(previous.baseline, readFieldModel())) {
          run++;
          pendingRun = undefined;
          setPendingValidation(current => current === previous.id ? undefined : current);
        }
      },
      baseline() { return snapshotField(baselines.current.get(field)); },
      pauseValidation() {
        const pause = { field };
        pausedField.current = pause;
        queueMicrotask(() => {
          if (pausedField.current === pause) pausedField.current = undefined;
        });
      },
      setFeedback(data) {
        run++;
        queued.current = [];
        setPendingValidation(undefined);
        if ("message" in data || "status" in data) {
          setError(undefined);
          setFeedback({
            message: data.message,
            status: data.status ?? (data.message ? "danger" : ""),
            explicit: data.status === "success",
          });
        }
      },
      clear() { run++; queued.current = []; setPendingValidation(undefined); setFeedback(undefined); setError(undefined); },
    };
    registered.current = item;
    const unregister = registerField(item);
    return () => {
      run++;
      registered.current = undefined;
      unregister();
      if (pendingRun) staleValidation.current = pendingRun.id;
    };
  }, [registerField, field, readModel, ruleState, required, textLabel, empties, validateMessages]);
  const [feedbackField, setFeedbackField] = useState(field);
  if (feedbackField !== field) {
    setFeedbackField(field);
    setPendingValidation(undefined);
    setFeedback(undefined);
    setError(undefined);
  }
  useLayoutEffect(() => {
    const stale = staleValidation.current;
    if (stale) {
      staleValidation.current = undefined;
      setPendingValidation(previous => previous === stale ? undefined : previous);
    }
  }, [registerField, field, readModel, ruleState, required, textLabel, pendingValidation, empties, validateMessages]);
  // A committed render can reuse the model reference after editing a nested value.
  useLayoutEffect(() => { registered.current?.reconcileValidation(); });
  // Event handlers can update the controlled model in the same React batch.
  useLayoutEffect(() => {
    const events = queued.current.splice(0);
    for (const event of events) {
      if (event.field === field && hasFormValidateTrigger(validateTrigger, event.trigger)) {
        observeValidation(registered.current?.validate(), wrapper.current?.ownerDocument ?? form?.getOwnerDocument());
      }
    }
  });
  const validateDraft = useCallback(async (value: unknown, signal: AbortSignal) =>
    (await registered.current?.validateDraft(value, signal)) ?? false, []);
  const clearDraftError = useCallback(() => registered.current?.clear(), []);
  const hasDraftRule = !!field && !!form && (required || !!source);
  const ownMessage = pendingValidation ? undefined : (feedback?.message || error?.message);
  const ownStatus = pendingValidation ? "validating" : feedback?.status ?? (error ? "danger" : undefined);
  const ownExplicit = !pendingValidation && feedback?.status === "success" && !!feedback.explicit;
  const isReadPretty = readPretty ?? parent.readPretty;
  const wasReadPretty = useRef(isReadPretty);
  useLayoutEffect(() => {
    if (wasReadPretty.current !== isReadPretty) registered.current?.clear();
    wasReadPretty.current = isReadPretty;
  }, [isReadPretty]);
  const nested = useNestedFeedback(field, ownStatus, ownMessage, !!noStyle && !isReadPretty, parent.reportFeedback, ownExplicit);
  const aggregate = nested.entries.reduce<{ status?: FeedbackStatus; explicit?: boolean }>((highest, entry) => {
    if (!entry.status) return highest;
    if (!highest.status || ranks[entry.status] > ranks[highest.status]) {
      return { status: entry.status, explicit: entry.explicit };
    }
    if (ranks[entry.status] === ranks[highest.status]) {
      return { status: entry.status, explicit: Boolean(highest.explicit || entry.explicit) };
    }
    return highest;
  }, {});
  const status = validateStatus ?? aggregate.status;
  const explicitSuccess = validateStatus !== undefined ? validateStatus === "success" : !!aggregate.explicit;
  const messages = nested.entries.filter(entry => !!entry.message);
  const message = messages.map(entry => entry.message).join("；");
  const hasError = status === "danger" && !!message;
  const visibleError = hasError && !isReadPretty;
  const hasExplicitHelp = explicitHelp !== undefined && explicitHelp !== null && explicitHelp !== false && explicitHelp !== "";
  const help = visibleError ? message : hasExplicitHelp ? explicitHelp : undefined;
  const uid = useId();
  const [controls, setControls] = useState<string[]>([]);
  const register = useCallback((id: string) => {
    setControls(ids => [...ids, id]);
    return () => setControls(ids => {
      const index = ids.indexOf(id);
      return ids.filter((_, position) => position !== index);
    });
  }, []);
  const hasLabel = !noStyle && !hideLabel && label != null;
  const labelId = hasLabel ? uid + "-label" : undefined;
  const descriptionId = !noStyle && help != null ? uid + "-help" : undefined;
  const descriptionText = typeof help === "string" || typeof help === "number" ? String(help) : undefined;
  const resolvedLayout = layout ?? parent.layout ?? "horizontal";
  const horizontal = resolvedLayout === "horizontal";
  const align = contentAlign ?? form?.contentAlign ?? "start";
  const labelFlex = labelColFlex ?? form?.labelColFlex;
  const fixed = horizontal && (labelFlex !== undefined || !!form?.autoLabelWidth);
  const measure = hasLabel && horizontal && !!form?.autoLabelWidth && labelFlex === undefined;
  const {labelRef, tooltipRef} = useLabelMeasurement(measure, !!tooltip, form?.reportWidth, labelComponent);
  const labelGrid = labelColProps ?? form?.labelColProps ?? {span:5};
  const wrapperGrid = wrapperColProps ?? form?.wrapperColProps ?? {span:19};
  const labelStyle = {justifyContent: horizontal ? justify[labelAlign ?? form?.labelAlign ?? "end"] : undefined,
    ...(labelColStyle ?? form?.labelColStyle), ...labelGrid.style};
  const contentStyle = {"--c-form-content-align": align, "--c-form-content-justify": justify[align],
    textAlign: align, justifyContent: contentFlex ? justify[align] : undefined} as CSSProperties;
  const fieldId = field ? fieldContainerId(form?.id, field) : undefined;
  const contentRef = useRef<HTMLDivElement>(null);
  const unique = [...new Set(controls)];
  const native = useNativeLabel(contentRef, labelComponent === "label" && !isReadPretty && htmlFor === undefined ? labelId : undefined, children, controls);
  const multipleFields = native.group || unique.length > 1;
  const single = multipleFields ? undefined : native.target ?? unique[0];
  const grouped = !!labelId && (multipleFields || labelComponent !== "label") && !htmlFor;
  const fieldLabelId = multipleFields && !htmlFor ? undefined : labelId;
  const resolvedStatus = status ? mapFormValidateStatusToSemanticStatus(status, { explicit: explicitSuccess }) : parent.status;
  const state = useMemo(() => ({
    disabled: disabled ?? parent.disabled, readOnly: readOnly ?? parent.readOnly,
    size: size ?? parent.size, status: resolvedStatus, editMode: editMode ?? parent.editMode, readPretty: readPretty ?? parent.readPretty,
    emptyValues: empties, registerEmptyValues, emptyText: emptyText ?? parent.emptyText, layout: resolvedLayout,
    hasOuterLabel: noStyle ? parent.hasOuterLabel : hasLabel,
    labelId: noStyle ? parent.labelId : fieldLabelId, labelTarget: noStyle ? parent.labelTarget : htmlFor, descriptionId: noStyle ? parent.descriptionId : descriptionId,
    descriptionText: noStyle ? parent.descriptionText : descriptionText,
    feedbackStatus: showFeedback && status ? status : undefined,
    field, reportFeedback: nested.report, validationMessage: status === "danger" ? message : undefined, validateDraft: hasDraftRule ? validateDraft : undefined, clearDraftError,
    registerOpenEditor: parent.registerOpenEditor, notify, register: noStyle ? parent.register : register,
  }), [parent, noStyle, disabled, readOnly, size, resolvedStatus, editMode, readPretty, empties, registerEmptyValues, emptyText, resolvedLayout, hasLabel, fieldLabelId, htmlFor, descriptionId, descriptionText, status, showFeedback, register, notify, field, nested.report, message, hasDraftRule, validateDraft, clearDraftError]);
  const showRequiredSymbol = !hideAsterisk && requiredMark && !state.readPretty;
  return <FormFieldContext.Provider value={state}>
    {noStyle ? children : <Row gutter={0} wrap={!fixed} div={!horizontal || hideLabel} {...rowProps} {...attrs} ref={wrapper} data-field={field} data-form-item=""
      className={[itemBase, itemBase + "-layout-" + resolvedLayout, form?.itemDivider && itemBase + "-divided", status && itemBase + "-status-" + status, hasExplicitHelp && itemBase + "-has-help", rowProps?.className, popupClassName(rowClass), className].filter(Boolean).join(" ")}>
      {!hideLabel && <Col {...labelGrid} style={labelStyle}
        flex={fixed ? labelFlex ?? (form?.maxWidth ? form.maxWidth + "px" : "none") : labelGrid.flex}
        className={[itemBase + "-label-col", fixed && itemBase + "-label-col-flex", measure && itemBase + "-label-col-auto", labelGrid.className].filter(Boolean).join(" ")}>
        {createElement(labelComponent, { onClick: focusExplicitSlider, ref: labelRef, id: labelId,
          htmlFor: state.readPretty ? undefined : htmlFor ?? (labelComponent === "label" ? single : undefined),
          className: labelBase,
        }, <>{showRequiredSymbol && asteriskPosition === "start" && renderRequiredSymbol(labelBase + "-required-symbol")}{label}
        {showRequiredSymbol && asteriskPosition === "end" && renderRequiredSymbol(labelBase + "-required-symbol")}{showColon && ":"}</>)}
        {tooltip && <Tooltip content={tooltip} trigger={["hover","focus","click"]}>
          <button ref={tooltipRef} type="button" className={labelBase + "-tooltip"} aria-label={tooltip}
            onClick={event => event.stopPropagation()}>
            <IconQuestionCircle />
          </button>
        </Tooltip>}
      </Col>}
      <Col {...(hideLabel ? {} : wrapperGrid)} flex={hideLabel || fixed ? "auto" : wrapperGrid.flex}
        id={fieldId ?? wrapperGrid.id} ref={scrollTarget} style={{...(wrapperColStyle ?? form?.wrapperColStyle), ...wrapperGrid.style}}
        className={[itemBase + "-wrapper-col", wrapperGrid.className].filter(Boolean).join(" ")}>
        <div className={itemBase + "-content-wrapper"}>
          <div ref={contentRef} style={contentStyle} className={[itemBase + "-content", contentFlex && itemBase + "-content-flex", popupClassName(contentClass)].filter(Boolean).join(" ")} role={grouped ? "group" : undefined}
          aria-labelledby={grouped ? labelId : undefined}>{children}</div>
        </div>
        {visibleError ? <div id={descriptionId} data-form-errors="">
          {messages.map(entry => <div key={entry.field} role="alert" className={itemBase + "-message"}>{entry.message}</div>)}
        </div> : help != null && <div id={descriptionId} className={itemBase + "-message " + itemBase + "-message-help"}>{help}</div>}
        {extra != null && <div className={itemBase + "-extra"}>{extra}</div>}
      </Col>
    </Row>}
  </FormFieldContext.Provider>;
});

const FormRoot = forwardRef<FormInstance, FormProps>(function Form({
  layout = "horizontal", disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText,
  labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex,
  id, autoLabelWidth, itemDivider, className, children, model: providedModel, scrollToError, scrollToErrorOffsetY, onModelChange, rules, onReset, onSubmit, onSubmitSuccess, onSubmitFailed, ...attrs
}, ref) {
  const { prefixCls = "c", size: configuredSize } = useConfig();
  const formBase = prefixCls + "-form";
  const resolvedSize = size ?? configuredSize ?? "md";
  const { i18nMessage } = useI18n(formDefault);
  const editingMessage = i18nMessage.form?.editing ?? "请先完成当前字段编辑";
  const [defaultModel] = useState(formProps.model.default);
  const model: Record<string, unknown> = providedModel ?? defaultModel;
  const submitCallbacks = useRef({ onSubmit, onSubmitSuccess, onSubmitFailed });
  useInsertionEffect(() => {
    submitCallbacks.current = { onSubmit, onSubmitSuccess, onSubmitFailed };
  }, [onSubmit, onSubmitSuccess, onSubmitFailed]);
  const currentModel = useRef(model);
  const [, reconcileModel] = useReducer((revision: number) => revision + 1, 0);
  const readModel = useCallback(() => currentModel.current, []);
  const publishModel = useCallback((next: Record<string, unknown>) => {
    if (!onModelChange) return;
    currentModel.current = next;
    // Reconcile with the controlled value even when the owner declines this proposal.
    reconcileModel();
    onModelChange(next);
  }, [onModelChange]);
  const element = useRef<HTMLFormElement>(null);
  const getOwnerDocument = useCallback(() => element.current?.ownerDocument, []);
  const editors = useRef(new Set<OpenEditor>());
  const editorRevision = useRef(0);
  const registerOpenEditor = useCallback((editor: OpenEditor) => {
    editorRevision.current++;
    editors.current.add(editor);
    return () => { editors.current.delete(editor); };
  }, []);
  const fields = useRef(new Set<RegisteredField>());
  const epoch = useRef(0);
  const registerField = useCallback((item: RegisteredField) => {
    epoch.current++;
    fields.current.add(item);
    return () => { epoch.current++; fields.current.delete(item); };
  }, []);
  const invalidate = useCallback(() => { epoch.current++; }, []);
  useInsertionEffect(() => {
    if (currentModel.current !== model) invalidate();
    currentModel.current = model;
  });
  useLayoutEffect(() => { invalidate(); return invalidate; }, [rules, invalidate]);
  const {maxWidth, reportWidth} = useLabelWidths();
  const validation = useMemo(() => ({model, readModel, getOwnerDocument, rules, register: registerField, id, autoLabelWidth, itemDivider,
    maxWidth, reportWidth, labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex}),
    [model, readModel, getOwnerDocument, rules, registerField, id, autoLabelWidth, itemDivider, maxWidth, reportWidth, labelAlign, contentAlign, labelColProps, wrapperColProps, labelColStyle, wrapperColStyle, labelColFlex]);
  const matched = useCallback((names?: string | string[]) => {
    const selected = names === undefined ? undefined : new Set(Array.isArray(names) ? names : [names]);
    return Array.from(fields.current).filter(item => !selected || selected.has(item.field));
  }, []);
  const scrollRun = useRef(0);
  const autoRun = useRef(0);
  useLayoutEffect(() => {
    autoRun.current++;
    scrollRun.current++;
  }, [scrollToError]);
  const scrollTargets = useCallback((items: RegisteredField[], form: HTMLFormElement) =>
    items.flatMap(item => {
      const node = item.getScrollTarget();
      return node?.isConnected && form.contains(node) ? [{item, node}] : [];
    }).sort((a, b) => a.node.compareDocumentPosition(b.node) & 2 ? 1 : -1), []);
  const positionField = useCallback((form: HTMLFormElement, node: HTMLElement | undefined, offset: string | number | undefined, eligible: () => boolean, options?: FormScrollOptions) => {
    const ticket = ++scrollRun.current;
    if (!node) return;
    const current = () => ticket === scrollRun.current && eligible() && element.current === form &&
      node.isConnected && form.contains(node);
    scrollField(node, offsetPixels(offset, node), current, options);
  }, []);
  const scrollToField = useCallback((field: string, options?: FormScrollOptions) => {
    const form = element.current;
    if (!form) return;
    const items = matched(field);
    const target = scrollTargets(items, form)[0];
    const id = fieldContainerId(form.id, field);
    const node = target?.node ?? Array.from(form.querySelectorAll<HTMLElement>("[id]")).find(candidate => {
      const owner = candidate.closest("[data-field]");
      return candidate.id === id && (!owner || owner.getAttribute("data-field") === field);
    });
    positionField(form, node, 0, () => node?.id === id && (!target || target.item.getScrollTarget() === node), options);
  }, [matched, positionField, scrollTargets]);
  const validate = useCallback(async (
    names?: string | string[],
    callback?: Callback,
    submit?: (errors: FormValidateErrors, stillCurrent: () => boolean) => void,
  ) => {
    const version = ++epoch.current;
    const autoTicket = ++autoRun.current;
    const previousScroll = scrollRun.current;
    const items = matched(names);
    const baseline = validationBaseline(currentModel.current);
    const initialEditorRevision = editorRevision.current;
    const current = () => version === epoch.current &&
      (!submit || editorRevision.current === initialEditorRevision) && matchesBaseline(baseline, currentModel.current);
    const results = await Promise.all(items.map(item => item.validate(baseline)));
    const errors = Object.fromEntries(results.flatMap(error => error ? [[error.field, error]] : [])) as NonNullable<FormValidateErrors>;
    const result = Object.keys(errors).length ? errors : undefined;
    if (current()) {
      if (submit) submit(result, current);
      else callback?.(result);
    }
    const eligible = () => autoTicket === autoRun.current && current();
    if (result && scrollToError && eligible() && previousScroll === scrollRun.current) {
      const form = element.current;
      if (form) {
        const invalid = new Map<string, {item: RegisteredField; node: HTMLElement}>();
        for (const target of scrollTargets(items.filter(item => Object.hasOwn(result, item.field) && fields.current.has(item)), form)) {
          if (!invalid.has(target.item.field)) invalid.set(target.item.field, target);
        }
        const targets = [...invalid.values()];
        const target = scrollToError === "start" ? targets[0] : targets.at(-1);
        if (target) positionField(form, target.node, scrollToErrorOffsetY, () =>
          eligible() && fields.current.has(target.item) && target.item.getScrollTarget() === target.node,
        );
      }
    }
    return result;
  }, [matched, positionField, scrollTargets, scrollToError, scrollToErrorOffsetY]);
  const resetFields = useCallback((names?: string | string[]) => {
    invalidate();
    const selected = names === undefined ? undefined : new Set(Array.isArray(names) ? names : [names]);
    for (const editor of editors.current) {
      if (!selected || (editor.field && selected.has(editor.field))) editor.reset();
    }
    const current = currentModel.current;
    let next = current;
    for (const item of matched(names)) {
      item.pauseValidation();
      item.clear();
      if (next) next = withFieldValue(next, item.field, item.baseline());
    }
    if (next && next !== current) publishModel(next);
  }, [invalidate, matched, publishModel]);
  const setFields = useCallback((data: Record<string, FormFieldData>) => {
    invalidate();
    const current = currentModel.current;
    let next = current;
    for (const item of matched(Object.keys(data))) {
      const patch = data[item.field];
      item.pauseValidation();
      item.setFeedback(patch);
      if (next && "value" in patch) next = withFieldValue(next, item.field, snapshotField(patch.value));
    }
    if (next && next !== current) publishModel(next);
  }, [invalidate, matched, publishModel]);
  useImperativeHandle(ref, () => Object.assign(element.current!, {
    scrollToField, resetFields, setFields,
    validate: (callback?: Callback) => validate(undefined, callback), validateField: (names: string | string[], callback?: Callback) => validate(names, callback),
    clearValidate(names?: string | string[]) { epoch.current++; matched(names).forEach(item => item.clear()); },
  }), [validate, matched, resetFields, setFields, scrollToField]);
  const state = useMemo(() => ({ layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, registerOpenEditor }),
    [layout, disabled, readOnly, size, editMode, readPretty, emptyValues, emptyText, registerOpenEditor]);
  return <FormLayoutContext.Provider value={layout}><ValidationContext.Provider value={validation}><FormFieldContext.Provider value={state}><form {...attrs} id={id} ref={element}
    className={[formBase, formBase + "-layout-" + layout, autoLabelWidth && formBase + "-auto-label-width", formBase + "-size-" + resolvedSize, className].filter(Boolean).join(" ")}
    onReset={event => {
      // A separate form rendered through a React portal can bubble here.
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      resetFields();
      onReset?.(event);
    }}
    onSubmit={event => {
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      const values = readModel() ?? {};
      const openEditor = editors.current.values().next().value;
      if (openEditor) {
        invalidate();
        openEditor.focus();
        onSubmitFailed?.({values, errors: {editing: {field: "editing", message: editingMessage}}}, event);
        return;
      }
      observeValidation(validate(undefined, undefined, (errors, stillCurrent) => {
        const callbacks = submitCallbacks.current;
        if (errors) callbacks.onSubmitFailed?.({values, errors}, event);
        else callbacks.onSubmitSuccess?.(values, event);
        if (stillCurrent()) submitCallbacks.current.onSubmit?.({values, errors}, event);
      }), event.currentTarget.ownerDocument);
    }}>{children}</form></FormFieldContext.Provider></ValidationContext.Provider></FormLayoutContext.Provider>;
});

export const FormItem = withPropsDefaults<FormItemProps, HTMLDivElement>(ItemRoot, formItemProps);
export const Form = Object.assign(withPropsDefaults<FormProps, FormInstance>(FormRoot, formProps), { Item: FormItem });
