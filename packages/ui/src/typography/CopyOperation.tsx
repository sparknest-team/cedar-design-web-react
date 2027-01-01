"use client";
import { IconCheckCircleFill } from "@cedar-design/icons-react/icon-check-circle-fill";
import { IconCopy } from "@cedar-design/icons-react/icon-copy";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type ReactNode } from "react";
import { useI18n } from "../locale/runtime";
import { typographyDefault } from "../locale/defaults/typography";
import { Tooltip, type TooltipProps } from "../tooltip";

async function copyText(doc: Document, text: string, current: () => boolean) {
  const clipboard = doc.defaultView?.navigator.clipboard;
  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(text);
      return true;
    } catch {
      if (!current()) return false;
    }
  }
  if (!doc.execCommand || !current()) return false;
  const selection = doc.getSelection();
  if (!selection) return false;
  const previous = Array.from({length:selection.rangeCount},(_,index)=>selection.getRangeAt(index).cloneRange());
  const span = doc.createElement("span");
  span.style.whiteSpace = "pre";
  span.textContent = text;
  doc.body.appendChild(span);
  try {
    const range = doc.createRange();
    range.selectNodeContents(span);
    selection.removeAllRanges();
    selection.addRange(range);
    return doc.execCommand("copy");
  } catch {
    return false;
  } finally {
    span.remove();
    selection.removeAllRanges();
    for (const range of previous) selection.addRange(range);
  }
}

export interface CopyProps {
  copyable?: boolean;
  copyText?: string;
  copyDelay?: number;
  copyTooltipProps?: Omit<TooltipProps,"children">;
  renderCopyIcon?: (scope: {copied:boolean}) => ReactNode;
  renderCopyTooltip?: (scope: {copied:boolean}) => ReactNode;
  onCopy?: (text:string) => void;
}
export function CopyOperation({readText,copyDelay=3000,copyTooltipProps,renderCopyIcon,renderCopyTooltip,onCopy,disabled}:
  CopyProps & {readText:()=>string; disabled?:boolean}) {
  const {t} = useI18n(typographyDefault);
  const [copied,setCopied] = useState(false);
  const onCopied = useRef(onCopy);
  useLayoutEffect(()=>{onCopied.current = onCopy;},[onCopy]);
  const operation = useRef({generation:0,timer:undefined as ReturnType<typeof setTimeout> | undefined});
  useLayoutEffect(()=>{
    const session = operation.current;
    return () => {
      session.generation++;
      clearTimeout(session.timer);
      session.timer = undefined;
      setCopied(false);
    };
  },[]);
  const label = t(copied ? "typography.copied" : "typography.copy");
  return <Tooltip content={renderCopyTooltip?.({copied}) ?? label} {...copyTooltipProps}>
    <button type="button" className={"c-typography-operation-"+(copied ? "copied" : "copy")}
      aria-label={label} disabled={disabled} onClick={async event=>{
        event.stopPropagation();
        const revision = ++operation.current.generation;
        const current = ()=>revision===operation.current.generation;
        clearTimeout(operation.current.timer);
        setCopied(false);
        const text = readText();
        if (!await copyText(event.currentTarget.ownerDocument,text,current) || !current()) return;
        setCopied(true);
        onCopied.current?.(text);
        if (current()) operation.current.timer = setTimeout(() => {
          if (!current()) return;
          operation.current.timer = undefined;
          setCopied(false);
        }, Number.isFinite(copyDelay) && copyDelay>=0 && copyDelay<=2147483647 ? copyDelay : 3000);
      }}>{renderCopyIcon?.({copied}) ?? (copied ? <IconCheckCircleFill /> : <IconCopy />)}</button>
  </Tooltip>;
}
