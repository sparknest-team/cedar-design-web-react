import "@cedar-design/ui-react/style";

const options = [
  { title: "送货上门", detail: "预计周四送达" },
  { title: "自提点", detail: "周五可取" },
];

export default function AtomicCssDemo() {
  return (
    <section aria-label="配送方式">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))", gap: "var(--c-sys-space-4)" }}>
        {options.map(({ title, detail }) => (
          <article key={title} className="c-surface-raised c-elevation--2" style={{ padding: "var(--c-sys-space-6)", borderRadius: 8 }}>
            <h3 className="c-content-primary" style={{ margin: 0 }}>{title}</h3>
            <p className="c-content-secondary" style={{ marginBottom: 0 }}>{detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
