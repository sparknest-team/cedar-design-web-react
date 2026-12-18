import { createNamespace } from "../_utils/constant";
import { useConfig } from "../config-provider/context";
import { IconLoading } from "@cedar-design/icons-react/icon-loading";
import { IconCheckCircleFill } from "@cedar-design/icons-react/icon-check-circle-fill";
import { IconExclamationCircleFill } from "@cedar-design/icons-react/icon-exclamation-circle-fill";
import { IconCloseCircleFill } from "@cedar-design/icons-react/icon-close-circle-fill";
import type { FieldState } from "../form/context";

const feedbackIcons = {
  validating: IconLoading,
  success: IconCheckCircleFill,
  warning: IconExclamationCircleFill,
  danger: IconCloseCircleFill,
};

export function InputFeedback({ status }: { status: FieldState["feedbackStatus"] }) {
  const { prefixCls } = useConfig();
  const { n } = createNamespace("input-feedback", prefixCls);
  const Icon = status && feedbackIcons[status];
  if (!Icon) return null;
  return <span className={[n(), n("--status-" + status), n("--" + status)].join(" ")} aria-hidden="true"><Icon /></span>;
}
