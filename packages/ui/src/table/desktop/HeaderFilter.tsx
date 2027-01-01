"use client";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { useId, useRef, useState } from "react";
import { Button } from "../../button";
import { Checkbox } from "../../checkbox";
import { Radio } from "../../radio";
import { Trigger } from "../../trigger";
import { useI18n } from "../../locale/runtime";
import { tableDefault } from "../../locale/defaults/table";
import type { TableColumnData, TableFilterable } from "../types";
import { classes } from "../render/classes";

export type FilterContent = NonNullable<TableFilterable["renderContent"]>;
const empty: string[] = [];
interface Props {
  column: TableColumnData;
  value?: string[];
  inline: boolean;
  setFilter: (field: string, values: string[]) => void;
  namedContent?: FilterContent;
}
function CustomFilter({render,scope}:{render:FilterContent;scope:Parameters<FilterContent>[0]}) {
  return <>{render(scope)}</>;
}
export function HeaderFilter({
  column,
  value = empty,
  inline,
  setFilter,
  namedContent,
}: Props) {
  const config = column.filterable!;
  const [draft, setDraft] = useState(value);
  const [previous, setPrevious] = useState(value);
  if (
    previous.length !== value.length ||
    previous.some((v, i) => v !== value[i])
  ) {
    setPrevious(value);
    setDraft(value);
  }
  const pending = useRef(draft);
  useLayoutEffect(() => {
    pending.current = draft;
  }, [draft]);
  function edit(values: string[]) {
    pending.current = values;
    setDraft(values);
  }
  const [localOpen, setOpen] = useState(false);
  const trigger = config.triggerProps;
  const open = trigger?.open ?? localOpen;
  const id = useId();
  const { t } = useI18n(tableDefault);
  const title =
    typeof column.title === "string" ? column.title : (column.dataIndex ?? "");
  const label = t("table.filterColumn", title);
  function toggle(next: boolean) {
    setOpen(next);
    trigger?.onOpenChange?.(next);
  }
  function apply(next: string[]) {
    if (column.dataIndex) setFilter(column.dataIndex, next);
    toggle(false);
  }
  const scope = {
    filterValue: draft,
    setFilterValue: edit,
    handleFilterConfirm: () => apply(pending.current),
    handleFilterReset: () => {
      edit([]);
      apply([]);
    },
  };
  const render =
    column.slots?.["filter-content"] ?? namedContent ?? config.renderContent;
  const content = (
    <div id={id} onClick={(e) => e.stopPropagation()}>
      {render ? (
        open ? (
          <CustomFilter render={render} scope={scope} />
        ) : null
      ) : (
        <div className="c-table-filters-content">
          <ul className="c-table-filters-list">
            {config.filters?.map(({ value: option, text }) => {
              const label = typeof text === "function" ? text() : text;
              return (
                <li className="c-table-filters-item" key={option}>
                  {config.multiple ? (
                    <Checkbox value={option} checked={draft.includes(option)} editMode="direct" uninjectGroupContext
                      onChange={checked => edit(checked ? [...draft, option] : draft.filter(value => value !== option))}>
                      {label}
                    </Checkbox>
                  ) : (
                    <Radio name={id} value={option} checked={draft[0] === option} editMode="direct" uninjectGroupContext
                      onChange={() => edit([option])}>
                      {label}
                    </Radio>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="c-table-filters-bottom">
            <Button size="xs" onClick={scope.handleFilterReset}>
              {t("table.resetText")}
            </Button>
            <Button
              size="xs"
              status="primary"
              onClick={scope.handleFilterConfirm}
            >
              {t("table.confirmButtonText")}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
  return (
    <span onClick={(e) => e.stopPropagation()}>
      <Trigger
        trigger="click"
        popupOffset={inline ? 4 : 0}
        {...trigger}
        content={content}
        open={open}
        onOpenChange={toggle}
      >
        <button
          type="button"
          aria-label={label}
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          className={classes(
            "c-table-filters",
            value.length > 0 && "c-table-filters-active",
            open && "c-table-filters-open",
            inline && "c-table-filters-align-left",
          )}
        >
          {column.slots?.["filter-icon"]?.() ?? config.icon?.() ?? (
            <svg
              viewBox="0 0 16 16"
              width="1em"
              height="1em"
              aria-hidden="true"
            >
              <path d="M1 2h14L9 9v4l-2 1V9z" fill="currentColor" />
            </svg>
          )}
        </button>
      </Trigger>
    </span>
  );
}
