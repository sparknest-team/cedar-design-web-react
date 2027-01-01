"use client";
import type { ReactNode } from "react";
import { Button } from "../button";
import { useI18n } from "../locale/runtime";
import { datePickerDefault } from "../locale/defaults/date-picker";
export interface DateActionScope {
  confirm: () => void;
  disabled: boolean;
  selectNow: () => void;
  nowDisabled: boolean;
}
interface ActionProps {
  showNow: boolean;
  showConfirm: boolean;
  nowDisabled: boolean;
  canConfirm: boolean;
  onConfirm: () => void;
  onSelectNow: () => void;
  children?: (scope: DateActionScope) => ReactNode;
}
export function DatePanelActions(props: ActionProps) {
  const { t } = useI18n(datePickerDefault);
  if (!props.showNow && !props.showConfirm && !props.children) return null;
  return (
    <div className="c-date-panel-actions">
      {props.children ? (
        props.children({
          confirm: props.onConfirm,
          disabled: !props.canConfirm,
          selectNow: props.onSelectNow,
          nowDisabled: props.nowDisabled,
        })
      ) : (
        <>
          {props.showNow && (
            <Button
              variant="outline"
              size="xs"
              disabled={props.nowDisabled}
              onClick={props.onSelectNow}
            >
              {t("datePicker.now")}
            </Button>
          )}
          {props.showConfirm && (
            <Button
              status="primary"
              size="xs"
              disabled={!props.canConfirm}
              onClick={props.onConfirm}
            >
              {t("datePicker.confirmButtonText")}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
