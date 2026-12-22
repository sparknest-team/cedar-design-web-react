import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import EnglishDemo from "./StyleUtilitiesDemo.en-US";
import ChineseDemo from "./StyleUtilitiesDemo.zh-CN";
import englishSource from "./StyleUtilitiesDemo.en-US.tsx?raw";
import chineseSource from "./StyleUtilitiesDemo.zh-CN.tsx?raw";

import { docsHref, type styleGuideSection } from "./doc-routes";
import { StyleTopicLinks, StyleTopicOutline, StyleTopicPage } from "./StyleTopicPage";

export function StyleGuideOutline({
  english,
  section,
  activeId,
}: {
  english: boolean;
  section?: ReturnType<typeof styleGuideSection>;
  activeId?: string;
}) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicOutline english={english} topic={section} activeId={activeId} />;
  }
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline page="style" english={english} activeId={activeId} />
      <a href="#utilities" className={activeId === "utilities" ? "active" : undefined}>
        {english ? "Theme-aware utilities" : "随主题变化的工具类"}
      </a>
    </>
  );
}

export default function StyleGuide({ english, section }: { english: boolean; section?: ReturnType<typeof styleGuideSection> }) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicPage english={english} topic={section} />;
  }
  const Demo = english ? EnglishDemo : ChineseDemo;
  const locale = english ? "en-US" : "zh-CN";

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Styles and themes" : "样式与主题"}</h1>
      <StyleTopicLinks english={english} />
      <ComponentApi page="style" english={english} />
      <section id="utilities" className="example-card">
        <h2 className="ds-md-heading ds-md-h2">{english ? "Theme-aware utilities" : "随主题变化的工具类"}</h2>
        <Demo />
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <ul>
        <li><a className="guide-link" data-docs-link href={docsHref("components/themes", locale)}>{english ? "Built-in themes" : "内置主题"}</a></li>
        <li><a className="guide-link" data-docs-link href={docsHref("components/theme-provider", locale)}>ThemeProvider</a></li>
      </ul>
    </main>
  );
}
