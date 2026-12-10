import { useState } from "react";
import * as icons from "@cedar-design/icons-react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const { iconNames, ...glyphs } = icons;

const groups = [
  ["Directions", /(^|-)(arrow|caret|chevron|left|right|up|down|expand|shrink|swap|rotate|fullscreen|backward|forward)(-|$)/],
  ["Status and feedback", /(^|-)(alert|check|close|error|exclamation|info|question|success|warning|empty|stop)(-|$)/],
  ["Editing", /(^|-)(align|attachment|bold|brush|copy|delete|edit|eraser|filter|font|formula|italic|link|list|paste|quote|redo|scissor|sort|underline|undo|zoom)(-|$)/],
  ["Files", /(^|-)(archive|book|bookmark|drive|file|folder|save|storage)(-|$)/],
  ["Media", /(^|-)(camera|image|live|music|mute|pause|play|record|skip|sound|video|voice)(-|$)/],
  ["Communication", /(^|-)(email|message|notification|phone|send|share|subscribe|user|robot)(-|$)/],
  ["Brands", /(^|-)(alipay|bytedance|codepen|facebook|github|gitlab|google|lark|qq|tiktok|twitter|wechat|weibo|xigua)(-|$)/],
  ["Weather", /(^|-)(weather|sun|moon)(-|$)/],
  ["Commerce", /(^|-)(barcode|cart|gift|shopping|tag)(-|$)/],
  ["General", /.*/],
] as const;

export default function IconCatalog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [feedback, setFeedback] = useState("");
  const buckets = new Map<string, string[]>();
  if (open) {
    for (const name of iconNames) {
      if (!name.includes(query.trim().toLowerCase())) continue;
      const group = groups.find(([, pattern]) => pattern.test(name))![0];
      const names = buckets.get(group) ?? [];
      names.push(name);
      buckets.set(group, names);
    }
  }
  async function copy(symbol: string, name: string) {
    const snippet = `import { ${symbol} } from "@cedar-design/icons-react/icon-${name}";

export default function Example() { return <${symbol} />; }`;
    try {
      await navigator.clipboard.writeText(snippet);
      setFeedback("Copied " + symbol);
      Message.success("Copied " + symbol);
    } catch {
      setFeedback(snippet);
      Message.error("Copy failed; please check clipboard permissions");
    }
  }
  return <details onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Icon catalog ({iconNames.length})</summary>
    <div style={{ marginTop: 12 }}>
      <CInput clearable prefix={<CIconSearch />} placeholder="Search icon names" aria-label="Search icons" value={query} onValueChange={next => setQuery(next ?? "")} />
    </div>
    <pre role="status">{feedback}</pre>
    {open && !buckets.size && <p>No matching icons.</p>}
    {groups.map(([group]) => {
      const names = buckets.get(group);
      if (!names) return null;
      return <section key={group}><h3>{group} ({names.length})</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(9rem, 1fr))", gap: 12 }}>
          {names.sort().map(name => {
            const symbol = "Icon" + name.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
            const Glyph = glyphs[symbol as keyof typeof glyphs];
            return <CButton key={name} variant="outline" style={{ height: "auto", minHeight: 112, padding: "14px 10px" }} onClick={() => void copy(symbol, name)}>
              <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, whiteSpace: "normal", overflowWrap: "anywhere" }}>
                <Glyph size={40} />
                <span>{name}</span>
              </span>
            </CButton>;
          })}
        </div>
      </section>;
    })}
  </details>;
}
