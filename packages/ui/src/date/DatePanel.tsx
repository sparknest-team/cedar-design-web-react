"use client";
import { createContext, useContext } from "react";
import type { HTMLAttributes, ReactNode, Ref } from "react";
import { DateRangeGrid } from "./DateRangeGrid";
import { DateGrid } from "./DateGrid";
import { scopeDateOptions } from "./date-locale";
import { useI18n } from "../locale/runtime";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { DatePanelActions, type DateActionScope } from "./DatePanelActions";
import { DateShortcuts } from "./DateShortcuts";
import { useDatePanel, type DatePanelOptions } from "./use-date-panel";
import type {
  DateShortcut,
  DateShortcutsPosition,
} from "./use-date-panel-tools";
import { sameDateInput, type DateSelection } from "./use-date-selection";

export const DatePanelOwner = createContext<{ hosted: boolean; canInteract: () => boolean } | undefined>(undefined);

interface PanelProps extends DatePanelOptions {
  rootRef?: Ref<HTMLDivElement>;
  rootProps?: HTMLAttributes<HTMLDivElement>;
  shortcuts?: readonly DateShortcut[];
  shortcutsPosition?: DateShortcutsPosition;
  renderExtra?: () => ReactNode;
  actions?: (scope: DateActionScope) => ReactNode;
  showCurrent?: boolean;
  dateRender?: (scope: { date: Date; type?: "start" | "end" }) => ReactNode;
  children?: (scope: {
    value: DateSelection;
    pickerValue: DateSelection;
    canConfirm: boolean;
    navigate: (value: DateSelection) => boolean;
    select: (value: DateSelection) => boolean;
    confirm: () => boolean;
  }) => ReactNode;
}
export function DatePanel(props: PanelProps) {
  const owner = useContext(DatePanelOwner);
  const hosted = owner?.hosted;
  const { locale, t } = useI18n(datePickerDefault);
  const rangeGrouping = props.range ? props.rangeGrouping ?? "part" : undefined;
  const options = scopeDateOptions({ ...props, rangeGrouping }, locale, props.dayStartOfWeek ?? 0);
  const { selection, tools, select, showNow, nowDisabled, selectNow, blocked, showConfirm, rangeOrderError, setFieldIndex, fieldIndex } =
    useDatePanel(options, owner?.canInteract);
  const Grid = props.range ? DateRangeGrid : DateGrid;
  const position = props.shortcutsPosition ?? "bottom";
  const classes = [
    "c-date-panel__layout",
    hosted ? "c-date-panel__layout--embedded" : "c-date-panel__layout--standalone",
    "c-date-panel__layout--" + position,
  ];
  if (props.range) classes.push("c-date-panel__layout--range");
  if (options.range && options.rangeGrouping === "endpoint") classes.push("c-date-panel__layout--endpoint");
  if (props.showTime) classes.push("c-date-panel__layout--time");
  if (props.type === "week") classes.push("c-date-panel__layout--week");
  if (props.shortcuts?.length && position !== "bottom")
    classes.push("c-date-panel__layout--side-shortcuts");
  const shortcuts = props.shortcuts?.length ? (
    <DateShortcuts shortcuts={props.shortcuts} position={position} blocked={blocked}
      onChoose={tools.choose} onPreview={tools.preview}/>
  ) : null;
  const rangeGrid = props.range && !props.children;
  const summaryShortcuts = rangeGrid && props.showTime && position === "bottom" ? shortcuts : null;
  const orderError = rangeOrderError && <p className="c-date-panel__order-error" role="alert">{t(options.showTime ? "datePicker.dateTimeRangeOrderError" : "datePicker.dateRangeOrderError")}</p>;
  const feedback = rangeGrid && (summaryShortcuts || orderError) ? <>{summaryShortcuts}{orderError}</> : undefined;
  const calendar = <Grid
    feedback={feedback}
    rangeIndex={fieldIndex}
    onRangeIndexChange={setFieldIndex}
    options={options}
    value={tools.displayValue}
    readValue={() => {
      const draft = selection.readDraft();
      return sameDateInput(draft, selection.draft) ? tools.displayValue : draft;
    }}
    pickerValue={tools.pickerValue}
    readPickerValue={tools.readPickerValue}
    blocked={blocked}
    canInteract={owner?.canInteract}
    dateRender={props.dateRender}
    showCurrent={props.showCurrent}
    select={select}
    navigate={tools.navigate}
  />;
  return (
    <div
      {...props.rootProps} ref={props.rootRef}
      className={[...classes, props.rootProps?.className]
        .filter(Boolean)
        .join(" ")}
    >
      {position !== "bottom" && shortcuts}
      <div className="c-date-panel__main">
        <div className="c-date-panel__body">
          {props.children ? (
            props.children({
              value: tools.displayValue,
              pickerValue: tools.pickerValue,
              canConfirm: selection.canConfirm,
              navigate: tools.navigate,
              select,
              confirm: selection.commit,
            })
          ) : props.range ? calendar : (
            <div className="c-picker-container c-picker-container-panel-only">{calendar}</div>
          )}
          {props.renderExtra?.()}
          {!rangeGrid && orderError}
          {position === "bottom" && !summaryShortcuts && shortcuts}
        </div>
        <DatePanelActions
          showNow={showNow}
          showConfirm={!hosted && showConfirm}
          nowDisabled={nowDisabled}
          canConfirm={selection.canConfirm}
          onSelectNow={() => { selectNow(); }}
          onConfirm={() => { if (!hosted) selection.commit(); }}
        >
          {props.actions}
        </DatePanelActions>
      </div>
    </div>
  );
}
