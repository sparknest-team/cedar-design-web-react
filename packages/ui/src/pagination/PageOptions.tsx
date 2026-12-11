"use client";
import { useConfig } from "../config-provider/context";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { createNamespace, type ComponentSize } from "../_utils/constant";
import { useI18n } from "../locale";
import { IconCheck } from "@cedar-design/icons-react/icon-check";
import { IconDown } from "@cedar-design/icons-react/icon-down";
import { Trigger } from "../trigger";

export interface PaginationPageSizeProps {
  disabled?: boolean;
  placement?:
    "top" | "top-start" | "top-end" | "bottom" | "bottom-start" | "bottom-end";
  popupContainer?: string | HTMLElement | false;
  className?: string;
  style?: CSSProperties;
}

interface PageOptionsProps {
  pageSize: number;
  sizeOptions?: readonly number[];
  size?: ComponentSize;
  disabled?: boolean;
  selectProps?: PaginationPageSizeProps;
  onChange: (value: number) => void;
}

export function PageOptions({
  pageSize,
  sizeOptions = [10, 20, 30, 40, 50],
  size = "md",
  disabled,
  selectProps,
  onChange,
}: PageOptionsProps) {
  const { prefixCls } = useConfig();
  const { n } = createNamespace("pagination", prefixCls);
  const { t } = useI18n();
  const label = t("pagination.countPerPage");
  const values = sizeOptions.filter(
    (value) => Number.isInteger(value) && value > 0,
  );
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState<{ index: number; value: number }>();
  const blocked = disabled || selectProps?.disabled;
  const selectedIndex = values.indexOf(pageSize);
  const highlightedIndex = highlight && values[highlight.index] === highlight.value
    ? highlight.index : highlight ? values.indexOf(highlight.value) : -1;
  const activeIndex = highlightedIndex >= 0 ? highlightedIndex : Math.max(0, selectedIndex);
  const active = values[activeIndex];
  function highlightRow(index: number) {
    const value = values[index];
    setHighlight(value === undefined ? undefined : { index, value });
  }
  const expanded = Boolean(open && !blocked);
  useLayoutEffect(() => {
    const list = listRef.current;
    const option = list?.querySelector<HTMLElement>("[data-active]");
    if (!expanded || !list || !option) return;
    const bounds = list.getBoundingClientRect();
    const row = option.getBoundingClientRect();
    if (row.bottom > bounds.bottom)
      list.scrollTop += row.bottom - bounds.bottom;
    else if (row.top < bounds.top) list.scrollTop -= bounds.top - row.top;
  }, [expanded, activeIndex, active]);
  if (open && blocked) setOpen(false);
  function toggle(next: boolean) {
    setOpen(next && !blocked);
    setHighlight(undefined);
  }
  function select(value: number) {
    if (blocked || !values.includes(value)) return;
    toggle(false);
    onChange(value);
  }
  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (blocked || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229) return;
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        if (!expanded) toggle(true);
        else if (values.length) {
          const direction = event.key === "ArrowDown" ? 1 : -1;
          highlightRow((activeIndex + direction + values.length) % values.length);
        }
        break;
      case "Home":
      case "End":
        if (!expanded) return;
        event.preventDefault();
        highlightRow(event.key === "Home" ? 0 : values.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!expanded) toggle(true);
        else if (active !== undefined) select(active);
        break;
      case "Tab":
        toggle(false);
        break;
    }
  }
  return (
    <span className={n("options")}>
      <Trigger
        trigger="click"
        open={expanded}
        onOpenChange={toggle}
        disabled={blocked}
        popupOffset={4}
        placement={selectProps?.placement ?? "bottom-start"}
        popupContainer={selectProps?.popupContainer}
        content={
          <div className="c-select-dropdown">
            <ul
              role="listbox"
              aria-label={label}
              ref={listRef}
              id={listId}
              className={n("size-list") + " c-select-dropdown-list c-select-dropdown-list-wrapper"}
            >
              {values.map((value, index) => (
                <li
                  className={[
                    "c-select-option",
                    index === selectedIndex && "c-select-option-selected",
                    index === activeIndex && "c-select-option-active",
                  ].filter(Boolean).join(" ")}
                  role="option"
                  key={index}
                  id={listId + "-" + index}
                  aria-selected={index === selectedIndex}
                  data-active={index === activeIndex || undefined}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => highlightRow(index)}
                  onClick={() => select(value)}
                >
                  <span className="c-select-option-content">{value} {label}</span>
                  {index === selectedIndex && <span aria-hidden="true" className="c-select-option-check"><IconCheck /></span>}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <button
          type="button"
          role="combobox"
          className={[
            n("size-select"),
            n("size-select--" + size),
            selectProps?.className,
          ]
            .filter(Boolean)
            .join(" ")}
          style={selectProps?.style}
          aria-label={label}
          aria-expanded={expanded}
          aria-haspopup="listbox"
          aria-controls={expanded ? listId : undefined}
          aria-activedescendant={
            expanded && active !== undefined
              ? listId + "-" + activeIndex
              : undefined
          }
          disabled={blocked}
          onKeyDown={keyDown}
        >
          <span>{pageSize} {label}</span>
          <IconDown aria-hidden="true" className={n("size-arrow")} />
        </button>
      </Trigger>
    </span>
  );
}
