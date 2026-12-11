"use client";
import type { ComponentType, Ref, SyntheticEvent } from "react";
import { FieldEditor, type FieldEditorHandle } from "../_components/FieldEditor";
import type { InputProps } from "./props";

type Value = string | null;
type EditEvent = SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
interface EditorProps {
  editorRef: Ref<FieldEditorHandle>;
  options: InputProps;
  value: Value;
  text: string;
  id: string;
  blocked: boolean;
  publish: (value: Value, event: EditEvent) => void;
  field: ComponentType<EditorFieldProps>;
  inputRef: Ref<HTMLInputElement>;
}
export interface EditorFieldProps {
  options: InputProps;
  id: string;
  inputRef: Ref<HTMLInputElement>;
  draft: Value;
  update: (value: Value) => void;
  pending: boolean;
  confirm: (event: EditEvent) => void;
  canEdit: () => boolean;
}

export function InputEditor({ editorRef, options, value, text, blocked, id, publish, field: Field, inputRef }: EditorProps) {
  return <FieldEditor editorRef={editorRef} options={{ ...options,
    "aria-label": options.ariaLabel ?? options["aria-label"],
    "aria-labelledby": options["aria-labelledby"],
    "aria-describedby": options["aria-describedby"],
  }} value={value} text={text} blocked={blocked} id={id} publish={publish} referenceLoading={options.loading}
    normalize={draft => options.modelModifiers?.trim ? draft?.trim() ?? null : draft}
    renderField={(draft, update, pending, confirm, _select, _readDraft, canInteract) =>
      <Field options={options} id={id} inputRef={inputRef} draft={draft} update={update} pending={pending} confirm={confirm} canEdit={() => canInteract(true)}/>} />;
}
