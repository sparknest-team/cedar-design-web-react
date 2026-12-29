import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import EnglishDemo from "./StyleUtilitiesDemo.en-US";
import ChineseDemo from "./StyleUtilitiesDemo.zh-CN";
import englishSource from "./StyleUtilitiesDemo.en-US.tsx?raw";
import chineseSource from "./StyleUtilitiesDemo.zh-CN.tsx?raw";
import utilitiesZh from "./style-topics/utilities.zh-CN.md?raw";
import utilitiesEn from "./style-topics/utilities.en-US.md?raw";

import type { styleGuideSection } from "./doc-routes";
import { StyleTopicOutline, StyleTopicPage } from "./StyleTopicPage";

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
  const reference = english ? utilitiesEn : utilitiesZh;
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline page="style-utilities" english={english} activeId={activeId} reference={reference} />
      <a href="#utilities" className={activeId === "utilities" ? "active" : undefined}>
        {english ? "Quick preview" : "快速预览"}
      </a>
    </>
  );
}

export default function StyleGuide({
  english,
  section,
}: {
  english: boolean;
  section?: ReturnType<typeof styleGuideSection>;
}) {
  if (section && section !== "style" && section !== "utilities") {
    return <StyleTopicPage english={english} topic={section} />;
  }
  const Demo = english ? EnglishDemo : ChineseDemo;
  const locale = english ? "en-US" : "zh-CN";
  const reference = english ? utilitiesEn : utilitiesZh;

  return (
    <main id="style-utilities" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english ? "Utilities Overview" : "总览 Utilities"}
      </h1>
      <ComponentApi page="style-utilities" english={english} reference={reference} />
      <h2 id="utilities" className="ds-md-heading ds-md-h2">
        {english ? "Quick preview" : "快速预览"}
      </h2>
      <section className="example-card">
        <div className="docs-demo-content">
          <Demo />
        </div>
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
    </main>
  );
}
