export { Dialog, Dialog as default, Dialog as _DialogComponent } from "./service";
export type { DialogInstance, DialogProps } from "./Dialog";
export type { DialogAction, DialogBeforeClose } from "./useDialogActions";
export type { DialogConfig, DialogMethod, DialogRenderContent, DialogReturn, DialogService, DialogUpdateConfig } from "./service";
export type DialogMessageAlign = NonNullable<import("./DialogPanel").DialogPanelProps["messageAlign"]>;
export type DialogTitleAlign = NonNullable<import("./DialogPanel").DialogPanelProps["titleAlign"]>;
export { dialogProps, dialogStatuses, type DialogStatus } from "./props";
export type { ActionGuardContext as DialogBeforeHookContext, BeforeHookDone as DialogBeforeHookDone } from "../_utils/before-hook";
