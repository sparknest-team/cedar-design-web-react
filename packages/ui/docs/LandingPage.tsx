import { docsHref, quickstartRoute } from "./doc-routes";
import { highlightCode } from "./highlight-code";

const mapleReactUrl = "https://maple.show/react/";

export default function LandingPage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const features = english
    ? [
        {
          title: "One Architecture",
          details: "Aligned component structure, public APIs and behavior conventions with Maple.",
        },
        {
          title: "Consistent APIs",
          details: "Shared capabilities follow consistent prop, event and type semantics across platforms.",
        },
        {
          title: "Shared Theme Language",
          details: "Semantic tokens, brand customization, and light and dark themes.",
        },
        {
          title: "Made for Desktop",
          details: "Components and layouts suited to mouse, keyboard and complex desktop applications.",
        },
        {
          title: "Import What You Use",
          details: "On-demand components, icons and styles with component resolvers.",
        },
        {
          title: "Types and Documentation",
          details: "React 18 / 19 and TypeScript with type definitions, bilingual documentation and examples.",
        },
      ]
    : [
        {
          title: "双端同构",
          details: "与 Maple 对齐组件结构、公共 API 与行为约定，让一端积累的经验延续到另一端。",
        },
        {
          title: "统一 API",
          details: "相同能力遵循一致的属性、事件和类型语义，减少跨端开发的理解成本。",
        },
        {
          title: "统一主题",
          details: "共享语义 Token 与主题语言，支持品牌定制和亮暗模式。",
        },
        {
          title: "桌面端体验",
          details: "面向鼠标、键盘与桌面布局，提供适合复杂页面的组件和交互。",
        },
        {
          title: "按需组合",
          details: "组件、图标与样式按需引入，配合解析器构建应用。",
        },
        {
          title: "类型与文档",
          details: "基于 React 18 / 19 与 TypeScript，提供类型提示、中英文文档与组件示例。",
        },
      ];

  return (
    <main id="landing" className="ds-md-doc" lang={locale}>
      <section className="ds-hero">
        <h1 className="ds-hero-title">Cedar Design Web</h1>
        <p className="ds-hero-tagline">
          {english ? "One design language. Desktop to mobile." : "同一套设计语言，从桌面到移动。"}
        </p>
        <div className="ds-hero-actions">
          <a className="ds-hero-action ds-hero-action--primary" data-docs-link href={docsHref(quickstartRoute, locale)}>
            {english ? "Get Started" : "快速上手"}
          </a>
          <a className="ds-hero-action" href={mapleReactUrl} target="_blank" rel="noopener noreferrer">
            {english ? "Explore Maple for Mobile ↗" : "探索移动端 Maple ↗"}
          </a>
        </div>
        <div className="ds-hero-features">
          {features.map(feature => (
            <div key={feature.title} className="ds-hero-feature">
              <h3>{feature.title}</h3>
              <p>{feature.details}</p>
            </div>
          ))}
        </div>
      </section>

      <h2 className="ds-md-heading ds-md-h2">
        {english ? "Cedar × Maple. Two platforms, one architecture." : "Cedar × Maple，同构的两端。"}
      </h2>
      <p>
        {english
          ? "Cedar is the desktop counterpart to Maple. The two libraries align component APIs, interaction semantics and design tokens, so familiar patterns carry across platforms while each keeps the interactions its platform needs."
          : "Cedar 是 Maple 的桌面端同构组件库。两端对齐组件 API、交互语义与设计 Token，让已有的组件使用经验延续到另一端，同时为鼠标、键盘与桌面布局提供合适的交互。"}
      </p>
      <div className="component-api-table">
        <table className="ds-md-table">
          <thead>
            <tr>
              <th scope="col">{english ? "Dimension" : "对比维度"}</th>
              <th scope="col">Cedar Design Web</th>
              <th scope="col">Maple Design Mobile</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">{english ? "Platform" : "面向场景"}</th>
              <td>{english ? "Desktop · mouse and keyboard" : "桌面端 · 鼠标与键盘"}</td>
              <td>{english ? "Mobile · touch" : "移动端 · 触控操作"}</td>
            </tr>
            <tr>
              <th scope="row">{english ? "Components" : "组件约定"}</th>
              <td>{english ? "Shared API and behavior conventions" : "统一 API 与行为语义"}</td>
              <td>{english ? "Shared API and behavior conventions" : "统一 API 与行为语义"}</td>
            </tr>
            <tr>
              <th scope="row">{english ? "Themes" : "主题体系"}</th>
              <td>{english ? "Semantic tokens · brand themes · light and dark modes" : "语义 Token · 品牌定制 · 亮暗主题"}</td>
              <td>{english ? "Semantic tokens · brand themes · light and dark modes" : "语义 Token · 品牌定制 · 亮暗主题"}</td>
            </tr>
            <tr>
              <th scope="row">{english ? "Explore" : "开始探索"}</th>
              <td>{english ? "You are here" : "当前站点"}</td>
              <td>
                <a className="ds-md-link" href={mapleReactUrl} target="_blank" rel="noopener noreferrer">
                  {english ? "Visit Maple ↗" : "前往 Maple ↗"}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="ds-md-heading ds-md-h2">{english ? "Start with Cedar" : "从 Cedar 开始"}</h2>
      <pre className="ds-md-pre" dir="ltr">
        <code>{highlightCode("pnpm add @cedar-design/ui-react", "shell")}</code>
      </pre>
      <p>
        {english ? (
          <>
            See the{" "}
            <a className="ds-md-link" data-docs-link href={docsHref(quickstartRoute, locale)}>
              quick start guide
            </a>{" "}
            for setup, component imports and styles. For mobile applications, explore{" "}
            <a className="ds-md-link" href={mapleReactUrl} target="_blank" rel="noopener noreferrer">
              Maple Design Mobile
            </a>
            .
          </>
        ) : (
          <>
            按照
            <a className="ds-md-link" data-docs-link href={docsHref(quickstartRoute, locale)}>
              快速上手
            </a>
            完成安装、组件引入和样式配置。移动端应用可前往{" "}
            <a className="ds-md-link" href={mapleReactUrl} target="_blank" rel="noopener noreferrer">
              Maple Design Mobile
            </a>
            。
          </>
        )}
      </p>

      <h2 className="ds-md-heading ds-md-h2">{english ? "Contributors" : "贡献者"}</h2>
      <p>{english ? "Shuai Meng · Jiaming Wu" : "孟帅 · 吴甲明"}</p>
    </main>
  );
}
