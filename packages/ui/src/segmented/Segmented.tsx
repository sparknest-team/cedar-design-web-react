"use client";
import { orientationProp } from "../_utils/orientation-prop";
import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { componentSizes, type ComponentSize } from "../_utils/constant";
import { useConfig } from "../config-provider/context";
import { mergeDescription, useFormField } from "../form/context";

export type SegmentedValue = string | number;
export interface SegmentedOption {
  value: SegmentedValue;
  label?: ReactNode | (() => ReactNode);
  disabled?: boolean;
  [key: PropertyKey]: unknown;
}
export interface SegmentedProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange" | "defaultValue" | "children"
> {
  value?: SegmentedValue;
  defaultValue?: SegmentedValue;
  options?: ReadonlyArray<SegmentedValue | SegmentedOption>;
  size?: ComponentSize;
  disabled?: boolean;
  readOnly?: boolean;
  block?: boolean;
  orientation?: "horizontal" | "vertical";
  name?: string;
  renderLabel?: (scope: { data: SegmentedOption }) => ReactNode;
  onValueChange?: (value: SegmentedValue) => void;
  onChange?: (value: SegmentedValue, event: Event) => void;
}
export type SegmentedInstance = HTMLDivElement;
export const segmentedProps = {
  value: { type: [String, Number], default: undefined },
  defaultValue: { type: [String, Number], default: undefined },
  options: { type: Array, default: () => [] },
  size: {
    type: String,
    validator: (size: ComponentSize) => componentSizes.includes(size),
  },
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  block: { type: Boolean, default: false },
  orientation: orientationProp,
  name: String,
} as const;
const SegmentedControl = forwardRef<SegmentedInstance, SegmentedProps>(
  function Segmented(
    {
      value,
      defaultValue,
      options = [],
      size,
      disabled,
      readOnly,
      block,
      orientation = "horizontal",
      name,
      renderLabel,
      onValueChange,
      onChange,
      id,
      className,
      ...attrs
    },
    ref,
  ) {
    const config = useConfig();
    const { settings, controlId } = useFormField(id);
    const generated = useId();
    const base = (config.prefixCls ?? "c") + "-segmented";
    const [local, setLocal] = useState(defaultValue);
    const selected = value === undefined ? local : value;
    const inactive = disabled ?? settings.disabled;
    const locked = readOnly ?? settings.readOnly;
    const keys = new Set<string>();
    return (
      <div
        ref={ref}
        role="radiogroup"
        aria-disabled={inactive || undefined}
        aria-readonly={locked || undefined}
        aria-labelledby={attrs["aria-label"] ? undefined : settings.labelId}
        {...attrs}
        id={controlId}
        aria-describedby={mergeDescription(
          attrs["aria-describedby"],
          settings.descriptionId,
        )}
        aria-invalid={settings.invalid || attrs["aria-invalid"]}
        className={[
          base,
          base + "--size-" + (size ?? settings.size ?? config.size ?? "md"),
          base + "--direction-" + orientation,
          block && base + "--block",
          inactive && base + "--disabled",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className={base + "__group"}>
          {options.map((raw) => {
            const option =
              typeof raw === "object"
                ? raw
                : { value: raw, label: String(raw) };
            const key =
              typeof option.value +
              ":" +
              (Object.is(option.value, -0) ? "-0" : String(option.value));
            if (keys.has(key)) return null;
            keys.add(key);
            const checked = Object.is(selected, option.value);
            const itemDisabled = inactive || option.disabled;
            return (
              <label
                key={key}
                className={[
                  base + "__item",
                  checked && base + "__item--selected",
                  itemDisabled && base + "__item--disabled",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <input
                  type="radio"
                  className={base + "__input"}
                  name={name ?? base + "-" + generated}
                  value={String(option.value)}
                  checked={checked}
                  disabled={itemDisabled}
                  aria-invalid={settings.invalid || undefined}
                  onClick={(event) => {
                    if (locked) event.preventDefault();
                  }}
                  onChange={(event) => {
                    if (event.nativeEvent.defaultPrevented || locked || itemDisabled || checked) return;
                    if (value === undefined) setLocal(option.value);
                    onValueChange?.(option.value);
                    onChange?.(option.value, event.nativeEvent);
                    settings.notify?.("change");
                  }}
                />
                <span className={base + "__label"}>
                  {renderLabel
                    ? renderLabel({ data: option })
                    : typeof option.label === "function"
                      ? option.label()
                      : (option.label ?? String(option.value))}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  },
);

export const Segmented = withPropsDefaults<SegmentedProps, SegmentedInstance>(SegmentedControl, segmentedProps);
