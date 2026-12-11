export default function CustomTrigger() {
  return <section>
    <CSelect editMode="direct" aria-label="配送站点" options={["港湾", "码头", "山丘"]}
      renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
        {text || "选择站点"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>}/>
    <CSelect editMode="click" aria-label="编辑备用站点" defaultValue="港湾"
      options={["港湾", "码头"]}
      renderTrigger={({buttonProps, text, open}) => <button {...buttonProps}>
        {text || "选择站点"} <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>}/>
  </section>;
}
