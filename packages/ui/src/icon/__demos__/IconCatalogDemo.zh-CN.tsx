import { useState } from "react";
import * as icons from "@cedar-design/icons-react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const { iconNames, ...glyphs } = icons;

const groups = [
  ["方向", /(^|-)(arrow|caret|chevron|left|right|up|down|expand|shrink|swap|rotate|fullscreen|backward|forward)(-|$)/],
  ["状态与反馈", /(^|-)(alert|check|close|error|exclamation|info|question|success|warning|empty|stop)(-|$)/],
  ["编辑", /(^|-)(align|attachment|bold|brush|copy|delete|edit|eraser|filter|font|formula|italic|link|list|paste|quote|redo|scissor|sort|underline|undo|zoom)(-|$)/],
  ["文件", /(^|-)(archive|book|bookmark|drive|file|folder|save|storage)(-|$)/],
  ["媒体", /(^|-)(camera|image|live|music|mute|pause|play|record|skip|sound|video|voice)(-|$)/],
  ["通信与用户", /(^|-)(email|message|notification|phone|send|share|subscribe|user|robot)(-|$)/],
  ["品牌", /(^|-)(alipay|bytedance|codepen|facebook|github|gitlab|google|lark|qq|tiktok|twitter|wechat|weibo|xigua)(-|$)/],
  ["天气", /(^|-)(weather|sun|moon)(-|$)/],
  ["商业", /(^|-)(barcode|cart|gift|shopping|tag)(-|$)/],
  ["通用", /.*/],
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
      setFeedback("已复制 " + symbol);
      Message.success("已复制 " + symbol);
    } catch {
      setFeedback(snippet);
      Message.error("复制失败，请检查浏览器剪贴板权限");
    }
  }
  return <details onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>图标目录 ({iconNames.length})</summary>
    <div style={{ marginTop: 12 }}>
      <CInput clearable prefix={<CIconSearch />} placeholder="搜索图标名称" aria-label="搜索图标" value={query} onValueChange={next => setQuery(next ?? "")} />
    </div>
    <pre role="status">{feedback}</pre>
    {open && !buckets.size && <p>没有匹配的图标。</p>}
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
