import type { SyntheticEvent } from "react";
import { Button } from "../../button";

export interface MapDialogFooterProps {
  n: (suffix?: string) => string;
  clearText: string;
  cancelText: string;
  confirmText: string;
  clearDisabled: boolean;
  cancelDisabled: boolean;
  cancelLoading: boolean;
  confirmDisabled: boolean;
  confirmLoading: boolean;
  showCancel: boolean;
  showConfirm: boolean;
  cancelButtonProps?: Record<string, any>;
  confirmButtonProps?: Record<string, any>;
  onClear: (e: SyntheticEvent<HTMLButtonElement>) => void;
  onCancel: (e: MouseEvent) => void;
  onConfirm: (e: MouseEvent) => void;
}

export function MapDialogFooter({
  n,
  clearText,
  cancelText,
  confirmText,
  clearDisabled,
  cancelDisabled,
  cancelLoading,
  confirmDisabled,
  confirmLoading,
  showCancel,
  showConfirm,
  cancelButtonProps,
  confirmButtonProps,
  onClear,
  onCancel,
  onConfirm,
}: MapDialogFooterProps) {
  return (
    <div className={n("dialog-footer")}>
      <Button
        className={n("dialog-clear")}
        variant="text"
        disabled={clearDisabled}
        onClick={onClear}
      >
        {clearText}
      </Button>
      <div className={n("dialog-actions")}>
        {showCancel ? (
          <Button
            {...cancelButtonProps}
            loading={cancelLoading}
            disabled={cancelDisabled}
            onClick={event => onCancel(event.nativeEvent)}
          >
            {cancelText}
          </Button>
        ) : null}
        {showConfirm ? (
          <Button
            status="primary"
            variant="default"
            {...confirmButtonProps}
            loading={confirmLoading}
            disabled={confirmDisabled}
            onClick={event => onConfirm(event.nativeEvent)}
          >
            {confirmText}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
