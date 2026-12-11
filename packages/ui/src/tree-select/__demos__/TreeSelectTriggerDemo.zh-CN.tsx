const warehouses = [
  { value: "north", label: "北仓" },
  { value: "south", label: "南仓" },
];

export default function WarehousePicker() {
  return <CTreeSelect data={warehouses} aria-label="更改收货仓库"
    triggerProps={{ placement: "bottom-start", autoFitPopupMinWidth: true }}
    renderTrigger={({text, triggerProps}) =>
      <button type="button" {...triggerProps}>{text || "选择仓库"}</button>} />;
}
