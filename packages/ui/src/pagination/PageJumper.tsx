"use client";
import { useConfig } from "../config-provider/context";
import { useRef, useState, type ReactNode } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { createNamespace, type ComponentSize } from "../_utils/constant";
import { Input } from "../input/Input";
import { useI18n } from "../locale/runtime";
import { paginationDefault } from "../locale/defaults/pagination";

interface PageJumperProps {
  current: number;
  getInitialDraft: () => string | undefined;
  onDraftChange: (text: string | undefined) => void;
  pages: number;
  size?: ComponentSize;
  disabled?: boolean;
  simple?: boolean;
  prepend?: ReactNode;
  append?: ReactNode;
  onChange: (page: number) => void;
}

export function PageJumper({
  current,
  getInitialDraft,
  onDraftChange,
  pages,
  size,
  disabled,
  simple,
  prepend,
  append,
  onChange,
}: PageJumperProps) {
  const { prefixCls } = useConfig();
  const { n } = createNamespace("pagination", prefixCls);
  const { t } = useI18n(paginationDefault);
  const [draft, setDraft] = useState<string | undefined>(getInitialDraft);
  const [draftPage, setDraftPage] = useState(current);
  if (draftPage !== current) {
    setDraftPage(current);
    setDraft(undefined);
  }
  const pendingDraft = useRef(draft);
  useLayoutEffect(() => {
    pendingDraft.current = draft;
  }, [draft]);
  function commit() {
    const value = pendingDraft.current;
    if (disabled || !pages || value === undefined) return;
    pendingDraft.current = undefined;
    onDraftChange(undefined);
    setDraft(undefined);
    const raw = value.trim();
    if (!/^\d+$/.test(raw) || !Number.isFinite(Number(raw))) return;
    onChange(Number(raw));
  }
  return (
    <span
      className={[n("jumper"), simple && n("jumper--simple")]
        .filter(Boolean)
        .join(" ")}
    >
      {!simple && (
        <span className={n("jumper-prepend")}>
          {prepend ?? t("pagination.goto")}
        </span>
      )}
      <Input
        className={n("input")}
        editMode="direct"
        variant="standard"
        size={size}
        disabled={disabled || !pages}
        clearable={false}
        hint={false}
        inputMode="numeric"
        aria-label={t("pagination.goto")}
        value={draft ?? String(current)}
        onChange={(value) => {
          const next = value ?? "";
          pendingDraft.current = next;
          onDraftChange(next);
          setDraft(next);
        }}
        onPressEnter={(event) => {
          event.preventDefault();
          commit();
        }}
        onBlur={commit}
      />
      {append != null && <span className={n("jumper-append")}>{append}</span>}
      {simple && <span className={n("page-count")}>/ {pages}</span>}
    </span>
  );
}
