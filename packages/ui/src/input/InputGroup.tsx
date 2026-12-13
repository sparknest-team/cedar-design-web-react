"use client";
import { createNamespace } from "../_utils/constant";
import { useConfig } from "../config-provider/context";
import { forwardRef, type HTMLAttributes } from "react";
import { InputGroupContext, useInputGroup } from "./context";
import type { InputGroupProps } from "./props";
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  function InputGroup(
    { children, className, size, variant, status, disabled, readOnly, hint, ...attrs },
    ref,
  ) {
    const { prefixCls } = useConfig();
    const { n } = createNamespace("input-group", prefixCls);
    const merged = useInputGroup({ size, variant, status, disabled, readOnly, hint });
    return (
      <InputGroupContext.Provider value={merged}>
        <div
          {...attrs}
          ref={ref}
          role={attrs.role ?? "group"}
          className={[
            n(),
            n("--size-" + merged.size),
            n("--variant-" + merged.variant),
            merged.disabled && n("--disabled"),
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      </InputGroupContext.Provider>
    );
  },
);
export const InputGroupLabel = forwardRef<
  HTMLSpanElement,
  HTMLAttributes<HTMLSpanElement>
>(function InputGroupLabel({ className, ...props }, ref) {
  const { n } = createNamespace("input-group-label", useConfig().prefixCls);
  return (
    <span
      {...props}
      ref={ref}
      className={[n(), className].filter(Boolean).join(" ")}
    />
  );
});
export default InputGroup;
