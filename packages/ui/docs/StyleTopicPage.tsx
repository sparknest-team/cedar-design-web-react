import type { ComponentType } from "react";
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { docsHref, styleGuideRoute, styleTopics, type StyleTopic } from "./doc-routes";

import colorChinese from "./style-topics/color.zh-CN.md?raw";
import colorEnglish from "./style-topics/color.en-US.md?raw";
import typographyChinese from "./style-topics/typography.zh-CN.md?raw";
import typographyEnglish from "./style-topics/typography.en-US.md?raw";
import paletteChinese from "./style-topics/palette.zh-CN.md?raw";
import paletteEnglish from "./style-topics/palette.en-US.md?raw";
import elevationChinese from "./style-topics/elevation.zh-CN.md?raw";
import elevationEnglish from "./style-topics/elevation.en-US.md?raw";
import atomicCssChinese from "./style-topics/atomic-css.zh-CN.md?raw";
import atomicCssEnglish from "./style-topics/atomic-css.en-US.md?raw";
import atomicUsageChinese from "./style-topics/atomic-usage.zh-CN.md?raw";
import atomicUsageEnglish from "./style-topics/atomic-usage.en-US.md?raw";
import alignmentChinese from "./style-topics/alignment.zh-CN.md?raw";
import alignmentEnglish from "./style-topics/alignment.en-US.md?raw";
import { AlignmentVisuals } from "./AlignmentVisuals";

import StyleColorsDemoZh from "./style-topics/StyleColorsDemo.zh-CN";
import StyleColorsDemoEn from "./style-topics/StyleColorsDemo.en-US";
import styleColorsSourceZh from "./style-topics/StyleColorsDemo.zh-CN.tsx?raw";
import styleColorsSourceEn from "./style-topics/StyleColorsDemo.en-US.tsx?raw";

import StylePaletteDemoZh from "./style-topics/StylePaletteDemo.zh-CN";
import StylePaletteDemoEn from "./style-topics/StylePaletteDemo.en-US";
import stylePaletteSourceZh from "./style-topics/StylePaletteDemo.zh-CN.tsx?raw";
import stylePaletteSourceEn from "./style-topics/StylePaletteDemo.en-US.tsx?raw";

import StyleTypographyDemoZh from "./style-topics/StyleTypographyDemo.zh-CN";
import StyleTypographyDemoEn from "./style-topics/StyleTypographyDemo.en-US";
import styleTypographySourceZh from "./style-topics/StyleTypographyDemo.zh-CN.tsx?raw";
import styleTypographySourceEn from "./style-topics/StyleTypographyDemo.en-US.tsx?raw";

import StyleElevationDemoZh from "./style-topics/StyleElevationDemo.zh-CN";
import StyleElevationDemoEn from "./style-topics/StyleElevationDemo.en-US";
import styleElevationSourceZh from "./style-topics/StyleElevationDemo.zh-CN.tsx?raw";
import styleElevationSourceEn from "./style-topics/StyleElevationDemo.en-US.tsx?raw";

import AtomicCssDemoZh from "./style-topics/AtomicCssDemo.zh-CN";
import AtomicCssDemoEn from "./style-topics/AtomicCssDemo.en-US";
import atomicCssSourceZh from "./style-topics/AtomicCssDemo.zh-CN.tsx?raw";
import atomicCssSourceEn from "./style-topics/AtomicCssDemo.en-US.tsx?raw";

import AtomicUsageDemoZh from "./style-topics/AtomicUsageDemo.zh-CN";
import AtomicUsageDemoEn from "./style-topics/AtomicUsageDemo.en-US";
import atomicUsageSourceZh from "./style-topics/AtomicUsageDemo.zh-CN.tsx?raw";
import atomicUsageSourceEn from "./style-topics/AtomicUsageDemo.en-US.tsx?raw";

const topics: Record<
  StyleTopic,
  {
    heading: { "zh-CN": string; "en-US": string };
    reference: { "zh-CN": string; "en-US": string };
    demo?: {
      Component: { "zh-CN": ComponentType; "en-US": ComponentType };
      source: { "zh-CN": string; "en-US": string };
    };
  }
> = {
  color: {
    heading: { "zh-CN": "颜色工具类", "en-US": "Color utilities" },
    reference: { "zh-CN": colorChinese, "en-US": colorEnglish },
    demo: {
      Component: { "zh-CN": StyleColorsDemoZh, "en-US": StyleColorsDemoEn },
      source: { "zh-CN": styleColorsSourceZh, "en-US": styleColorsSourceEn },
    },
  },
  palette: {
    heading: { "zh-CN": "色板 Palette", "en-US": "Palette" },
    reference: { "zh-CN": paletteChinese, "en-US": paletteEnglish },
    demo: {
      Component: { "zh-CN": StylePaletteDemoZh, "en-US": StylePaletteDemoEn },
      source: { "zh-CN": stylePaletteSourceZh, "en-US": stylePaletteSourceEn },
    },
  },
  typography: {
    heading: { "zh-CN": "字体排版 Typography", "en-US": "Typography" },
    reference: { "zh-CN": typographyChinese, "en-US": typographyEnglish },
    demo: {
      Component: { "zh-CN": StyleTypographyDemoZh, "en-US": StyleTypographyDemoEn },
      source: { "zh-CN": styleTypographySourceZh, "en-US": styleTypographySourceEn },
    },
  },
  elevation: {
    heading: { "zh-CN": "阴影与层级 Elevation", "en-US": "Elevation" },
    reference: { "zh-CN": elevationChinese, "en-US": elevationEnglish },
    demo: {
      Component: { "zh-CN": StyleElevationDemoZh, "en-US": StyleElevationDemoEn },
      source: { "zh-CN": styleElevationSourceZh, "en-US": styleElevationSourceEn },
    },
  },
  "atomic-css": {
    heading: { "zh-CN": "原子化 CSS", "en-US": "Atomic CSS Setup" },
    reference: { "zh-CN": atomicCssChinese, "en-US": atomicCssEnglish },
    demo: {
      Component: { "zh-CN": AtomicCssDemoZh, "en-US": AtomicCssDemoEn },
      source: { "zh-CN": atomicCssSourceZh, "en-US": atomicCssSourceEn },
    },
  },
  "atomic-usage": {
    heading: { "zh-CN": "常用写法", "en-US": "Common patterns" },
    reference: { "zh-CN": atomicUsageChinese, "en-US": atomicUsageEnglish },
    demo: {
      Component: { "zh-CN": AtomicUsageDemoZh, "en-US": AtomicUsageDemoEn },
      source: { "zh-CN": atomicUsageSourceZh, "en-US": atomicUsageSourceEn },
    },
  },
  alignment: {
    heading: { "zh-CN": "容器与表单对齐", "en-US": "Container and form alignment" },
    reference: { "zh-CN": alignmentChinese, "en-US": alignmentEnglish },
  },
};

export function StyleTopicLinks({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <ul>
      {styleTopics.map(topic => (
        <li key={topic}>
          <a className="ds-md-link" data-docs-link href={docsHref(styleGuideRoute + "/" + topic, locale)}>
            {topics[topic].heading[locale]}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function StyleTopicOutline({
  english,
  topic,
  activeId,
}: {
  english: boolean;
  topic: StyleTopic;
  activeId?: string;
}) {
  const locale = english ? "en-US" : "zh-CN";
  const { reference, demo } = topics[topic];
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline page={"style-" + topic} english={english} activeId={activeId} reference={reference[locale]} />
      {topic === "alignment" && (
        <a
          href="#alignment-visual-scenarios"
          className={activeId === "alignment-visual-scenarios" ? "active" : undefined}
        >
          {english ? "Visual Scenario Comparisons" : "设计场景视觉对照"}
        </a>
      )}
      {demo && (
        <a href={`#style-${topic}-example`} className={activeId === `style-${topic}-example` ? "active" : undefined}>
          {english ? "Example" : "示例"}
        </a>
      )}
    </>
  );
}

export function StyleTopicPage({ english, topic }: { english: boolean; topic: StyleTopic }) {
  const locale = english ? "en-US" : "zh-CN";
  const { heading, reference, demo } = topics[topic];
  const Demo = demo?.Component[locale];
  return (
    <main id={`style-${topic}`} className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{heading[locale]}</h1>
      <ComponentApi page={"style-" + topic} english={english} reference={reference[locale]} />
      {topic === "alignment" && <AlignmentVisuals english={english} />}
      {demo && Demo && (
        <>
          <h2 id={`style-${topic}-example`} className="ds-md-heading ds-md-h2">
            {english ? "Example" : "示例"}
          </h2>
          <section className="example-card">
            <div className="docs-demo-content">
              <Demo />
            </div>
            <DemoSource locale={locale} source={demo.source[locale]} collapsible />
          </section>
        </>
      )}
    </main>
  );
}
