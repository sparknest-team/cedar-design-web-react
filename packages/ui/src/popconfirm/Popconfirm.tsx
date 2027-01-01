"use client";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useMemo, useImperativeHandle, useRef, useState, type ReactNode, type Ref, type MouseEvent } from "react";
import { statusIcons } from "../_components/status-icons";
import { Button, type ButtonProps } from "../button";
import { useI18n } from "../locale/runtime";
import { popconfirmDefault } from "../locale/defaults/popconfirm";
import { useConfig } from "../config-provider/context";
import { triggerPlacements, type TriggerPlacement } from "../trigger/contract";
import { popupClassName } from "../trigger/class-value";
import { AnchoredPopup, type AnchoredPopupProps, type PopupInstance } from "../trigger/AnchoredPopup";
import { invokeBeforeHook, type ActionGuardContext, type BeforeHookDone, type BeforeHookResult } from "../_utils/before-hook";

type Action = "confirm" | "cancel";
type Guard<A extends Action> = (payload: {action: A}, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult;
export type PopconfirmBeforeConfirm = Guard<"confirm">;
export type PopconfirmBeforeCancel = Guard<"cancel">;
export type PopconfirmInstance = PopupInstance;
export const popconfirmStatuses = ["info", "success", "warning", "danger"] as const;
export type PopconfirmStatus = (typeof popconfirmStatuses)[number];
export interface PopconfirmProps extends AnchoredPopupProps {
  ref?: Ref<PopconfirmInstance>;
  content?: ReactNode;
  status?: PopconfirmStatus;
  icon?: ReactNode;
  confirmButtonText?: string;
  cancelText?: string;
  confirmButtonLoading?: boolean;
  confirmButtonProps?: ButtonProps;
  cancelButtonProps?: ButtonProps;
  beforeConfirm?: PopconfirmBeforeConfirm;
  beforeCancel?: PopconfirmBeforeCancel;
  onConfirm?: () => void;
  onCancel?: () => void;
  onGuardError?: (error: unknown, action: Action) => void;
}
export const popconfirmProps = {
  content: String, placement: { type: String, default: "top", validator: (value: TriggerPlacement) => triggerPlacements.includes(value) }, open: { type: Boolean, default: undefined },
  defaultOpen: Boolean, status: { type: String, default: "info", validator: (value: string) => Object.hasOwn(icons, value) }, confirmButtonText: String, cancelText: String,
  confirmButtonLoading: Boolean, confirmButtonProps: Object, cancelButtonProps: Object, contentClass: [String, Array, Object],
  contentStyle: Object, arrowClass: [String, Array, Object], arrowStyle: Object, popupContainer: popupContainerProp,
  beforeConfirm: Function, beforeCancel: Function,
} as const;

const icons = {
  info: statusIcons.info,
  success: statusIcons.success,
  warning: statusIcons.warning,
  danger: statusIcons.danger,
} as const;
const PopconfirmControl = forwardRef<PopconfirmInstance, PopconfirmProps>(function Popconfirm({content, status = popconfirmProps.status.default, icon, confirmButtonText, cancelText, confirmButtonLoading,
  confirmButtonProps, cancelButtonProps, beforeConfirm, beforeCancel, onConfirm, onCancel, onGuardError,
  open, defaultOpen = false, onOpenChange, contentClass, contentStyle, arrowClass, ...props}, ref) {
  const prefix = (useConfig().prefixCls ?? "c") + "-popconfirm";
  const statusIcon = Object.hasOwn(icons, status) ? icons[status] : undefined;
  const [local, setLocal] = useState(defaultOpen);
  const shown = open ?? local;
  const confirmDisabled = confirmButtonProps?.disabled, cancelDisabled = cancelButtonProps?.disabled;
  const session = useMemo(() => ({shown, beforeConfirm, beforeCancel, confirmDisabled, cancelDisabled}),
    [shown, beforeConfirm, beforeCancel, confirmDisabled, cancelDisabled]);
  const activeSession = useRef<{ configuration: typeof session } | null>(null);
  const [attempt, setAttempt] = useState<{ session: typeof session; action: Action }>();
  const pending = attempt?.session === session ? attempt.action : undefined;
  const operation = useRef<AbortController | null>(null);
  const notifications = useRef({open, onOpenChange, onConfirm, onCancel, onGuardError});
  useLayoutEffect(() => {
    notifications.current = {open, onOpenChange, onConfirm, onCancel, onGuardError};
  });
  const trigger = useRef<PopupInstance>(null);
  useImperativeHandle(ref, () => trigger.current!);
  const [dialog, setDialog] = useState<HTMLDivElement | null>(null);
  const { t } = useI18n(popconfirmDefault);
  const confirmLabel = confirmButtonText || t("popconfirm.confirmButtonText");
  const cancelLabel = cancelText || t("popconfirm.cancelText");
  const retire = useCallback(() => {
    const controller = operation.current;
    if (!controller) return;
    operation.current = null;
    controller.abort();
    setAttempt(undefined);
  }, []);
  useLayoutEffect(() => {
    activeSession.current = { configuration: session };
    return () => {
      activeSession.current = null;
      retire();
    };
  }, [session, retire]);
  useLayoutEffect(() => {
    if (!dialog) return;
    if (shown) dialog.focus({preventScroll:true});
    else if (dialog.contains((dialog.getRootNode() as Document | ShadowRoot).activeElement)) {
      trigger.current?.focusReference();
    }
  }, [shown, dialog]);
  function request(next: boolean) {
    retire();
    if (notifications.current.open === undefined) setLocal(next);
    notifications.current.onOpenChange?.(next);
  }
  async function act(action: Action, event: Event) {
    const binding = activeSession.current;
    if (binding?.configuration !== session || !shown || operation.current) return;
    const finish = () => {
      const {onConfirm: confirm, onCancel: cancel} = notifications.current;
      (action === "confirm" ? confirm : cancel)?.();
      if (activeSession.current === binding) request(false);
    };
    if (!(action === "confirm" ? beforeConfirm : beforeCancel)) { finish(); return; }
    const owner = new AbortController();
    operation.current = owner;
    setAttempt({session, action});
    const context = {signal:owner.signal, event};
    try {
      const allowed = await invokeBeforeHook(done => action === "confirm"
        ? beforeConfirm?.({action}, done, context) : beforeCancel?.({action}, done, context), context);
      if (operation.current === owner && allowed) finish();
    } catch (error) {
      if (operation.current === owner) notifications.current.onGuardError?.(error, action);
    } finally {
      if (operation.current === owner) { operation.current = null; setAttempt(undefined); }
    }
  }
  function actionButton(action: Action, options: ButtonProps = {}) {
    const loading = !!options.loading || pending === action || (action === "confirm" && !!confirmButtonLoading);
    function click(event: MouseEvent<HTMLButtonElement> & MouseEvent<HTMLAnchorElement>) {
      const binding = activeSession.current;
      options.onClick?.(event);
      if (activeSession.current === binding && !event.defaultPrevented && !options.disabled && !loading) void act(action, event.nativeEvent);
    }
    return <Button size="xs" variant={action === "confirm" ? "text" : undefined} {...options}
      onClick={click} loading={loading} disabled={options.disabled || !!pending}>
      {action === "confirm" ? confirmLabel : cancelLabel}
    </Button>;
  }
  return <AnchoredPopup placement={popconfirmProps.placement.default} trigger="click" popupOffset={10} animationName="zoom-in-fade-out" showArrow autoFitTransformOrigin
    {...props} baseClass={prefix} ref={trigger} hasContent open={shown} onOpenChange={request}
    arrowClass={[prefix + "-popup-arrow", arrowClass]}
    semanticAttrs={(id, visible) => ({"aria-haspopup":"dialog","aria-expanded":visible,"aria-controls":id})}
    renderPanel={id => <div ref={setDialog} id={id} role="dialog" tabIndex={-1} aria-label={confirmLabel}
      aria-describedby={id + "-content"} className={popupClassName([prefix + "-popup-content", contentClass])} style={contentStyle}>
      <div className={prefix + "-body"} aria-busy={!!pending || confirmButtonLoading || confirmButtonProps?.loading || cancelButtonProps?.loading || undefined}>
        <span className={prefix + "-icon"}>{icon ?? statusIcon}</span>
        <span id={id+"-content"} className={prefix + "-content"}>{content}</span>
      </div>
      <div className={prefix + "-footer"}>{actionButton("cancel",cancelButtonProps)}{actionButton("confirm",confirmButtonProps)}</div>
    </div>} />;
});

export const Popconfirm = withPropsDefaults<PopconfirmProps, PopconfirmInstance>(PopconfirmControl, popconfirmProps);
