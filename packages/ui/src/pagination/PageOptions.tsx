"use client";
import { useConfig } from "../config-provider/context";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { createNamespace, type ComponentSize } from "../_utils/constant";
import { useI18n } from "../locale/runtime";
import { paginationDefault } from "../locale/defaults/pagination";
import { IconCheck } from "@cedar-design/icons-react/icon-check";
import { IconDown } from "@cedar-design/icons-react/icon-down";
import { FieldDecorator } from "../field-decorator";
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
  const { n: sf } = createNamespace("selection-field", prefixCls);
  const selectPrefix = createNamespace("select", prefixCls).n();
  const { t } = useI18n(paginationDefault);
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
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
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
          <div className={`${selectPrefix}-dropdown`}>
            <ul
              role="listbox"
              aria-label={label}
              ref={listRef}
              id={listId}
              className={`${n("size-list")} ${selectPrefix}-dropdown-list ${selectPrefix}-dropdown-list-wrapper`}
            >
              {values.map((value, index) => (
                <li
                  className={[
                    `${selectPrefix}-option`,
                    index === selectedIndex && `${selectPrefix}-option-selected`,
                    index === activeIndex && `${selectPrefix}-option-active`,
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
                  <span className={`${selectPrefix}-option-content`}>{value} {label}</span>
                  {index === selectedIndex && <span aria-hidden="true" className={`${selectPrefix}-option-check`}><IconCheck /></span>}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <FieldDecorator
          className={[sf(), selectProps?.className].filter(Boolean).join(" ")}
          style={selectProps?.style}
          variant="standard"
          size={size}
          disabled={blocked}
          focused={expanded}
          decorativeHint
          value={pageSize + " " + label}
          suffix={
            <span
              className={[sf("icon"), expanded && sf("icon--open")].filter(Boolean).join(" ")}
              aria-hidden="true"
            >
              <IconDown />
            </span>
          }
        >
          <span className={sf("content")}>
            <span className={sf("selection")}>
              <span className={sf("label")}>{pageSize} {label}</span>
            </span>
            <input
              type="text"
              readOnly
              role="combobox"
              className={[sf("input"), sf("input--with-value")].join(" ")}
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
              value=""
              onKeyDown={keyDown}
            />
          </span>
        </FieldDecorator>
      </Trigger>
    </span>
  );
}
