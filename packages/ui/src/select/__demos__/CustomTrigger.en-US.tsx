export default function CustomTrigger() {
  return <section>
    <CSelect editMode="direct" aria-label="Delivery stop" options={["Harbor", "Pier", "Hill"]}
      renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
        {text || "Choose a stop"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>}/>
    <CSelect editMode="click" aria-label="Edit alternate stop" defaultValue="Harbor"
      options={["Harbor", "Pier"]}
      renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
        {text || "Choose a stop"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>}/>
  </section>;
}
