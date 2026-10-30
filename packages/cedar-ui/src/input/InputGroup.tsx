"use client";
import { forwardRef, useContext, type HTMLAttributes } from "react";
import { InputGroupContext, useInputGroup } from "./context";
import type { InputGroupProps } from "./props";
export const InputGroup = forwardRef<HTMLDivElement, InputGroupProps>(
  function InputGroup(
    { children, className, size, variant, disabled, readOnly, hint, ...attrs },
    ref,
  ) {
    const merged = useInputGroup({ size, variant, disabled, readOnly, hint });
    const parent = useContext(InputGroupContext);
    const resolved = {
      ...merged,
      variant: variant ?? parent?.variant ?? "filled",
    };
    return (
      <InputGroupContext.Provider value={resolved}>
        <div
          {...attrs}
          ref={ref}
          role={attrs.role ?? "group"}
          className={[
            "c-input-group",
            `c-input-group--size-${merged.size}`,
            `c-input-group--variant-${resolved.variant}`,
            merged.disabled && "c-input-group--disabled",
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
  return (
    <span
      {...props}
      ref={ref}
      className={["c-input-group-label", className].filter(Boolean).join(" ")}
    />
  );
});
export default InputGroup;
