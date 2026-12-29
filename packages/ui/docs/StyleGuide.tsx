import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import utilitiesZh from "./style-topics/utilities.zh-CN.md?raw";
import utilitiesEn from "./style-topics/utilities.en-US.md?raw";

import type { styleGuideSection } from "./doc-routes";
import { renderStyleDemo, StyleTopicOutline, StyleTopicPage } from "./StyleTopicPage";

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
  const locale = english ? "en-US" : "zh-CN";
  const reference = english ? utilitiesEn : utilitiesZh;

  return (
    <main id="utilities" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english ? "Style Utilities" : "Utilities 工具类总览"}
      </h1>
      <ComponentApi
        page="style-utilities"
        english={english}
        reference={reference}
        renderDemo={(src, key) => renderStyleDemo(src, locale, key)}
      />
    </main>
  );
}
