import { useEffect, useRef } from "react";
import { isDevelopment } from "./development";

export function useControlledWarning(
  componentName: string,
  isControlled: boolean,
  hasChangeHandler: boolean,
  options?: {
    disabled?: boolean;
    readOnly?: boolean;
    readPretty?: boolean;
    propName?: string;
  },
) {
  const warnedRef = useRef(false);
  const interactive = !options?.disabled && !options?.readOnly && !options?.readPretty;
  useEffect(() => {
    if (!isDevelopment || warnedRef.current) return;
    if (isControlled && !hasChangeHandler && interactive) {
      warnedRef.current = true;
      const prop = options?.propName ?? "value";
      const defaultProp = `default${prop[0]!.toUpperCase()}${prop.slice(1)}`;
      console.warn(
        `[${componentName}] Controlled \`${prop}\` was provided without \`onChange\`. ` +
          `Pass \`onChange\` to update the controlled state, use \`${defaultProp}\` for uncontrolled usage, or set \`readOnly\` / \`disabled\` / \`readPretty\`.`,
      );
    }
  }, [componentName, isControlled, hasChangeHandler, interactive, options?.propName]);
}
