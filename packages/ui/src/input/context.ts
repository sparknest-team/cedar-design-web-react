import { useConfig } from "../config-provider/context";
import { fieldDecoratorProps } from "../field-decorator/props";
import { FormFieldContext } from "../form/context";
import { createContext, useContext } from "react";
import type { RefObject } from "react";
import type { InputGroupProps, InputProps } from "./props";
export const OneTimeCodeCellContext = createContext(false);
export const InputInteractionContext = createContext<{
  compositionScope?: { input: RefObject<HTMLInputElement | null>; open: boolean };
  shouldCommitOnBlur?: (input:HTMLInputElement) => boolean;
  shouldCommitOnEnter?: (input: HTMLInputElement) => boolean;
  onProcessedInput?: (input:HTMLInputElement,text:string,event:Event) => void;
  resolveNativeResetValue?: (input: HTMLInputElement) => string | null | undefined;
}>({});
export const InputGroupContext = createContext<InputGroupProps | null>(null);
export function useInputGroup(
  props: Pick<
    InputProps,
    "size" | "variant" | "status" | "disabled" | "readOnly" | "hint"
  >,
) {
  const config = useConfig();
  const field = useContext(FormFieldContext);
  const group = useContext(InputGroupContext);
  return {
    size: props.size ?? group?.size ?? field.size ?? config.size ?? "md",
    variant: props.variant ?? group?.variant ?? "outline",
    status: props.status ?? group?.status ?? field.status,
    disabled: props.disabled ?? group?.disabled ?? field.disabled ?? false,
    readOnly: props.readOnly ?? group?.readOnly ?? field.readOnly ?? false,
    hint: props.hint ?? group?.hint,
  };
}

export function useDecoratedInputGroup(
  props: Parameters<typeof useInputGroup>[0],
) {
  const merged = useInputGroup(props);
  const field = useContext(FormFieldContext);
  return {
    ...merged,
    hint: !(field.hasOuterLabel ?? field.labelId) && (merged.hint ?? fieldDecoratorProps.hint.default),
  };
}
