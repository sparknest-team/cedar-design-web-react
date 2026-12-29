import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import {
  configurationGuideRoute,
  docsHref,
  importOnDemandGuideRoute,
  platformGuideRoute,
} from "./doc-routes";
import EnglishDemo from "./quickstart/QuickstartTagDemo.en-US";
import ChineseDemo from "./quickstart/QuickstartTagDemo.zh-CN";
import englishSource from "./quickstart/QuickstartTagDemo.en-US.tsx?raw";
import chineseSource from "./quickstart/QuickstartTagDemo.zh-CN.tsx?raw";
import englishGuide from "./quickstart/guide.en-US.md?raw";
import chineseGuide from "./quickstart/guide.zh-CN.md?raw";

export function QuickstartOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page="quickstart"
        english={english}
        activeId={activeId}
        reference={english ? englishGuide : chineseGuide}
      />
      <a href="#quickstart-example" className={activeId === "quickstart-example" ? "active" : undefined}>
        {english ? "Live example" : "在线交互示例"}
      </a>
      <a href="#quickstart-next-steps" className={activeId === "quickstart-next-steps" ? "active" : undefined}>
        {english ? "Next steps" : "下一步"}
      </a>
    </>
  );
}

export default function QuickstartPage({ english, componentHome }: { english: boolean; componentHome: string }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Quick start" : "快速开始"}</h1>
      <ComponentApi page="quickstart" english={english} reference={english ? englishGuide : chineseGuide} />
      <h2 id="quickstart-example" className="ds-md-heading ds-md-h2">
        {english ? "Live example" : "在线交互示例"}
      </h2>
      <section className="example-card">
        <div className="docs-demo-content">
          <Demo />
        </div>
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <h2 id="quickstart-next-steps" className="ds-md-heading ds-md-h2">
        {english ? "Next steps" : "下一步"}
      </h2>
      <ul>
        <li>
          <a className="ds-md-link" data-docs-link href={docsHref(importOnDemandGuideRoute, locale)}>
            {english ? "Import on demand" : "按需引入"}
          </a>
          {english
            ? ": configure automatic JSX imports with CedarResolver, manual subpath imports, or full styles."
            : "：配置推荐的自动按需引入，或选择手动子路径、全量样式方案。"}
        </li>
        <li>
          <a className="ds-md-link" data-docs-link href={docsHref(platformGuideRoute, locale)}>
            {english ? "Platforms and compatibility" : "平台选择与兼容性"}
          </a>
          {english
            ? ": React 18.3+ / 19 compatibility, Next.js App Router SSR/RSC, and Webpack 4 configuration."
            : "：了解 React 18.3+ / 19 兼容性、Next.js App Router SSR 与 Webpack 4 构建接入。"}
        </li>
        <li>
          <a className="ds-md-link" data-docs-link href={docsHref(configurationGuideRoute, locale)}>
            {english ? "Defaults and global configuration" : "默认值与全局配置"}
          </a>
          {english
            ? ": customize component default props, overlay z-index, and global ripple behavior."
            : "：统一组件默认属性、浮层起始层级与涟漪开关。"}
        </li>
        <li>
          <a className="ds-md-link" data-docs-link href={docsHref("components/themes", locale)}>
            {english ? "Theming" : "主题定制"}
          </a>
          {english
            ? ": switch light/dark presets, generate brand themes with Themes.fromSeed, and scope local overrides."
            : "：切换亮暗主题预设、使用 Themes.fromSeed 生成品牌色并管理局部主题覆盖。"}
        </li>
        <li>
          <a className="ds-md-link" data-docs-link href={docsHref(componentHome, locale)}>
            {english ? "Browse components" : "浏览组件"}
          </a>
          {english
            ? ": explore interactive demos and API references across all desktop components."
            : "：按分类查看全部桌面端组件的交互示例与 API 文档。"}
        </li>
      </ul>
    </main>
  );
}
