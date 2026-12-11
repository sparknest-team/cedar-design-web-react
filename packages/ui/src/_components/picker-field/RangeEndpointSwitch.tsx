import type { ReactNode } from "react";

interface RangeEndpointSwitchProps {
  active: number;
  onActivate: (index: number) => void;
  endpoint: (index: number) => { description: string; value: ReactNode; detail?: ReactNode; disabled?: boolean };
}

export function RangeEndpointSwitch({active, endpoint, onActivate}: RangeEndpointSwitchProps) {
  return <div className="c-range-grouping-summary">{[0, 1].map(index => {
    const {description, value, detail, disabled} = endpoint(index);
    return <button key={index} type="button" aria-pressed={active === index} aria-description={description}
      disabled={disabled} onClick={() => onActivate(index)}>
      <span>{value}</span>{detail != null && <small>{detail}</small>}
    </button>;
  })}</div>;
}
