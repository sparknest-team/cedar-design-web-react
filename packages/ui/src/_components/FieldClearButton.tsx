import { IconCloseCircleFill } from "@cedar-design/icons-react/icon-close-circle-fill";
import { createNamespace } from "../_utils/constant";
import { useConfig } from "../config-provider/context";
import type { InputProps, InputClearIconSlotProps } from "../input/props";

interface FieldClearButtonProps {
  label: string;
  renderIcon?: InputProps["renderClearIcon"];
  onClear: InputClearIconSlotProps["clear"];
}

export function FieldClearButton({ label, renderIcon, onClear }: FieldClearButtonProps) {
  const { n } = createNamespace("field-decorator", useConfig().prefixCls);
  const clear: InputClearIconSlotProps["clear"] = event => {
    event.stopPropagation();
    onClear(event);
  };
  const buttonProps: InputClearIconSlotProps["buttonProps"] & { "data-field-clear": string } = {
    type: "button",
    className: n("clear-btn"),
    "data-field-clear": "",
    "aria-label": label,
    onMouseDown: event => event.preventDefault(),
    onClick: clear,
  };

  if (renderIcon) return renderIcon({ clear, buttonProps });
  return <button {...buttonProps}>
    <IconCloseCircleFill aria-hidden="true" />
  </button>;
}
