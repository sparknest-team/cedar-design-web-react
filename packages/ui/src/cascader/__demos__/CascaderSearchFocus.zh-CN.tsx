import { useState } from "react";

const ports = [
  { value: "north", label: "北港" },
  { value: "south", label: "南港" },
];

export default function CascaderSearchFocus() {
  const [options, setOptions] = useState(ports);

  return (
    <section aria-label="港口搜索结果变化">
      <CSpace wrap size={8}>
        <CButton onMouseDown={event => event.preventDefault()}
          onClick={() => setOptions([ports[1]])}>移除北港</CButton>
        <CButton onMouseDown={event => event.preventDefault()}
          onClick={() => setOptions([])}>清空港口结果</CButton>
      </CSpace>
      <CCascader aria-label="搜索港口" multiple filterable
        defaultInputValue="港" options={options} popupContainer={false}
        triggerProps={{ autoFitPosition: false, clickOutsideToClose: false }} />
    </section>
  );
}
