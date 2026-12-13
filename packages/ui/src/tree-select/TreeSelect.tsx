"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { treeSelectProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import {forwardRef, useCallback, useImperativeHandle, useRef, useState, type Ref} from "react";
import {fieldsetDisablesControl, useFieldsetDisabled} from "../_utils/use-fieldset-disabled";
import type {FieldEditorHandle} from "../_components/FieldEditor";
import {useFieldEmptyValues, useFormField, mergeDescription} from "../form/context";
import {useOptionSource, type OptionsLoader} from "../_utils/use-option-source";
import type {TreeNodeData} from "../tree/model";
import {DirectTreeSelect, type DirectTreeSelectProps} from "./DirectTreeSelect";

export interface TreeSelectInstance {
  refresh(): Promise<void>;
  focus(): void;
  blur(): void;
}
export interface TreeSelectProps extends Omit<DirectTreeSelectProps,"data"|"fieldRef"|"filterMethod"|"onLoadError"|"inlineEditor"|"editorCanInteract"|"readDraft"|"editorRef"|"onCustomBlur"> {
  ref?: Ref<TreeSelectInstance>;
  data?: readonly TreeNodeData[] | OptionsLoader<TreeNodeData>;
  onValueChange?: DirectTreeSelectProps["onChange"];
  filterTreeNode?: DirectTreeSelectProps["filterMethod"];
  onLoadError?: (error:unknown, node?:TreeNodeData) => void;
}
const noData: readonly TreeNodeData[] = [];

const TreeSelectControl = forwardRef<TreeSelectInstance, TreeSelectProps>(function TreeSelect({ data, filterTreeNode, onLoadError, onSearch, onValueChange, ...props}, ref) {
  const field = useRef<HTMLElement>(null);
  const [reference, setReference] = useState<HTMLElement | null>(null);
  const bindField = useCallback((node: HTMLElement | null) => {
    field.current = node;
    setReference(node);
  }, []);
  const searchRevision = useRef(0);
  const editor = useRef<FieldEditorHandle>(null);
  const {controlId, settings} = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const disabled = props.disabled ?? settings.disabled;
  const readPretty = props.readPretty ?? settings.readPretty;
  const disabledByFieldset = useFieldsetDisabled(reference);
  const sourceBlocked = !!(disabled || readPretty || disabledByFieldset || !reference);
  const source = useOptionSource(data, sourceBlocked, onLoadError);
  const {syncQuery} = source;
  useLayoutEffect(() => {
    if (disabledByFieldset && !props.retainInputValue) syncQuery(props.inputValue ?? "");
  }, [disabledByFieldset, props.retainInputValue, props.inputValue, syncQuery]);
  const [lastLoaded, setLastLoaded] = useState<{loader:typeof data; nodes:readonly TreeNodeData[]}>();
  if (source.remote && !source.loading && !sourceBlocked && source.options &&
      (lastLoaded?.loader !== data || lastLoaded?.nodes !== source.options)) {
    setLastLoaded({loader:data, nodes:source.options});
  }
  const nodes = (readPretty || disabledByFieldset) && source.remote && lastLoaded?.loader === data
    ? lastLoaded?.nodes : source.options;
  const refresh = useRef(source.refresh);
  useLayoutEffect(() => {refresh.current = source.refresh;}, [source.refresh]);
  useImperativeHandle(ref, () => ({
    refresh:() => fieldsetDisablesControl(field.current) ? Promise.resolve() : refresh.current(),
    focus:() => (editor.current ?? field.current)?.focus(), blur:() => (editor.current ?? field.current)?.blur(),
  }), []);
  return <DirectTreeSelect {...props} id={controlId} data={nodes ?? noData} fieldRef={bindField} editorRef={editor} editMode={props.editMode ?? settings.editMode}
    readPretty={readPretty} size={props.size ?? settings.size} status={props.status ?? settings.status} error={props.error ?? settings.invalid} disabled={disabled} readOnly={props.readOnly ?? settings.readOnly}
    emptyValues={props.emptyValues ?? settings.emptyValues} emptyText={props.emptyText ?? settings.emptyText}
    aria-labelledby={props["aria-labelledby"] ?? (props["aria-label"] ? undefined : settings.labelId)}
    aria-describedby={mergeDescription(props["aria-describedby"], settings.descriptionId)}
    aria-invalid={props["aria-invalid"] ?? props.error ?? settings.invalid}
    onCustomBlur={() => settings.notify?.("blur")}
    onBlur={event => {props.onBlur?.(event); settings.notify?.("blur");}}
    onChange={next => { onValueChange?.(next); props.onChange?.(next); settings.notify?.("change"); }}
    loading={props.loading || source.loading} onLoadError={onLoadError} filterMethod={filterTreeNode}
    disableFilter={props.disableFilter || (source.remote && !filterTreeNode)} onSearch={query => {
      if (fieldsetDisablesControl(field.current)) return;
      const revision = ++searchRevision.current;
      notifyService(field.current?.ownerDocument ?? globalThis.document, onSearch, query);
      if (revision === searchRevision.current && !fieldsetDisablesControl(field.current)) void source.search(query);
    }}/>;
});
export const TreeSelect = withPropsDefaults<TreeSelectProps, TreeSelectInstance>(TreeSelectControl, treeSelectProps);
