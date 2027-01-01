"use client";
import type { MouseEvent, ReactNode } from "react";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const selectedOptionsLocale = { ...commonDefault, ...fieldPresentationDefault };

interface SelectedOption {
  key: string;
  label: string;
  disabled?: boolean;
}

interface SelectedOptionsProps<Item extends SelectedOption> {
  items: readonly Item[];
  disabled: boolean;
  limit?: number;
  renderLabel?: (item: Item) => ReactNode;
  onRemove: (item: Item, event: MouseEvent<HTMLButtonElement>) => void;
  onClear: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}

export function SelectedOptions<Item extends SelectedOption>({ items, disabled, limit, renderLabel, onRemove, onClear, children }: SelectedOptionsProps<Item>) {
  const { t, i18nMessage } = useI18n(selectedOptionsLocale);
  const count = (i18nMessage.fieldPresentation?.selectionCount ?? "{count}").replace("{count}", String(items.length)) +
    (limit ? ` / ${limit}` : "");
  const remove = t("fieldPresentation.selectionRemove");
  return <div className="c-selected-options">
    <div className="c-selected-options__summary">
      <span role="status">{count}</span>
      <button type="button" className="c-selected-options__clear" disabled={disabled || !items.some(item => !item.disabled)} onClick={onClear}>
        {t("common.clear")}
      </button>
    </div>
    {items.length > 0 && <div className="c-selected-options__tags" aria-label={count}>
      {items.map((item, index) => <span key={item.key + "/" + index} className="c-selected-options__tag">
        <span className="c-selected-options__label">{renderLabel?.(item) ?? item.label}</span>
        <button type="button" className="c-selected-options__remove" disabled={disabled || item.disabled}
          aria-label={remove + " " + item.label} onClick={event => onRemove(item, event)}>×</button>
      </span>)}
    </div>}
    <div className="c-selected-options__options">{children}</div>
  </div>;
}
