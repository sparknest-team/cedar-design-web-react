import { useEffect, useRef } from "react";
import Context, { useUIContext } from "@cedar-design/ui-react/context";

export default function RipplePreference() {
  const { enableRipple: enabled } = useUIContext();
  const original = useRef<boolean | undefined>(undefined);
  useEffect(() => {
    return () => {
      if (original.current !== undefined)
        Context.enableRipple = original.current;
    };
  }, []);
  function change(enabled: boolean) {
    original.current ??= Context.enableRipple;
    Context.enableRipple = enabled;
  }
  return (
    <div>
      <CCheckbox checked={enabled} onValueChange={(next) => change(next === true)}>
        Enable ripple effects
      </CCheckbox>
      <CButton>Preview ripple</CButton>
    </div>
  );
}
