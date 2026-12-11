const warehouses = [
  { value: "north", label: "North warehouse" },
  { value: "south", label: "South warehouse" },
];

export default function WarehousePicker() {
  return <CTreeSelect data={warehouses} aria-label="Change receiving warehouse"
    triggerProps={{ placement: "bottom-start", autoFitPopupMinWidth: true }}
    renderTrigger={({text, triggerProps}) =>
      <button type="button" {...triggerProps}>{text || "Choose a warehouse"}</button>} />;
}
