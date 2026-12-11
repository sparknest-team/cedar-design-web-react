import { useState } from "react";

const ports = [
  { value: "north", label: "North Port" },
  { value: "south", label: "South Port" },
];

export default function CascaderSearchFocus() {
  const [options, setOptions] = useState(ports);

  return (
    <section aria-label="Changing port results">
      <CSpace wrap size={8}>
        <CButton onMouseDown={event => event.preventDefault()}
          onClick={() => setOptions([ports[1]])}>Remove North Port</CButton>
        <CButton onMouseDown={event => event.preventDefault()}
          onClick={() => setOptions([])}>Clear port results</CButton>
      </CSpace>
      <CCascader aria-label="Port search" multiple filterable
        defaultInputValue="Port" options={options} popupContainer={false}
        triggerProps={{ autoFitPosition: false, clickOutsideToClose: false }} />
    </section>
  );
}
