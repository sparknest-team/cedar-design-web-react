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

import StyleUtilitiesDemoZh from "./StyleUtilitiesDemo.zh-CN";
import StyleUtilitiesDemoEn from "./StyleUtilitiesDemo.en-US";
import styleUtilitiesSourceZh from "./StyleUtilitiesDemo.zh-CN.tsx?raw";
import styleUtilitiesSourceEn from "./StyleUtilitiesDemo.en-US.tsx?raw";

import StyleColorFillDemoZh from "./style-topics/StyleColorFillDemo.zh-CN";
import StyleColorFillDemoEn from "./style-topics/StyleColorFillDemo.en-US";
import styleColorFillSourceZh from "./style-topics/StyleColorFillDemo.zh-CN.tsx?raw";
import styleColorFillSourceEn from "./style-topics/StyleColorFillDemo.en-US.tsx?raw";

import StyleColorBorderDemoZh from "./style-topics/StyleColorBorderDemo.zh-CN";
import StyleColorBorderDemoEn from "./style-topics/StyleColorBorderDemo.en-US";
import styleColorBorderSourceZh from "./style-topics/StyleColorBorderDemo.zh-CN.tsx?raw";
import styleColorBorderSourceEn from "./style-topics/StyleColorBorderDemo.en-US.tsx?raw";

import StyleColorTextDemoZh from "./style-topics/StyleColorTextDemo.zh-CN";
import StyleColorTextDemoEn from "./style-topics/StyleColorTextDemo.en-US";
import styleColorTextSourceZh from "./style-topics/StyleColorTextDemo.zh-CN.tsx?raw";
import styleColorTextSourceEn from "./style-topics/StyleColorTextDemo.en-US.tsx?raw";

import StyleColorBackgroundDemoZh from "./style-topics/StyleColorBackgroundDemo.zh-CN";
import StyleColorBackgroundDemoEn from "./style-topics/StyleColorBackgroundDemo.en-US";
import styleColorBackgroundSourceZh from "./style-topics/StyleColorBackgroundDemo.zh-CN.tsx?raw";
import styleColorBackgroundSourceEn from "./style-topics/StyleColorBackgroundDemo.en-US.tsx?raw";

import StylePaletteDemoZh from "./style-topics/StylePaletteDemo.zh-CN";
import StylePaletteDemoEn from "./style-topics/StylePaletteDemo.en-US";
import stylePaletteSourceZh from "./style-topics/StylePaletteDemo.zh-CN.tsx?raw";
import stylePaletteSourceEn from "./style-topics/StylePaletteDemo.en-US.tsx?raw";

import StyleTypographyFontDemoZh from "./style-topics/StyleTypographyFontDemo.zh-CN";
import StyleTypographyFontDemoEn from "./style-topics/StyleTypographyFontDemo.en-US";
import styleTypographyFontSourceZh from "./style-topics/StyleTypographyFontDemo.zh-CN.tsx?raw";
import styleTypographyFontSourceEn from "./style-topics/StyleTypographyFontDemo.en-US.tsx?raw";

import StyleTypographySizeDemoZh from "./style-topics/StyleTypographySizeDemo.zh-CN";
import StyleTypographySizeDemoEn from "./style-topics/StyleTypographySizeDemo.en-US";
import styleTypographySizeSourceZh from "./style-topics/StyleTypographySizeDemo.zh-CN.tsx?raw";
import styleTypographySizeSourceEn from "./style-topics/StyleTypographySizeDemo.en-US.tsx?raw";

import StyleTypographyFamilyDemoZh from "./style-topics/StyleTypographyFamilyDemo.zh-CN";
import StyleTypographyFamilyDemoEn from "./style-topics/StyleTypographyFamilyDemo.en-US";
import styleTypographyFamilySourceZh from "./style-topics/StyleTypographyFamilyDemo.zh-CN.tsx?raw";
import styleTypographyFamilySourceEn from "./style-topics/StyleTypographyFamilyDemo.en-US.tsx?raw";

import StyleTypographyWeightDemoZh from "./style-topics/StyleTypographyWeightDemo.zh-CN";
import StyleTypographyWeightDemoEn from "./style-topics/StyleTypographyWeightDemo.en-US";
import styleTypographyWeightSourceZh from "./style-topics/StyleTypographyWeightDemo.zh-CN.tsx?raw";
import styleTypographyWeightSourceEn from "./style-topics/StyleTypographyWeightDemo.en-US.tsx?raw";

import StyleTypographyAlignDemoZh from "./style-topics/StyleTypographyAlignDemo.zh-CN";
import StyleTypographyAlignDemoEn from "./style-topics/StyleTypographyAlignDemo.en-US";
import styleTypographyAlignSourceZh from "./style-topics/StyleTypographyAlignDemo.zh-CN.tsx?raw";
import styleTypographyAlignSourceEn from "./style-topics/StyleTypographyAlignDemo.en-US.tsx?raw";

import StyleTypographyLineHeightDemoZh from "./style-topics/StyleTypographyLineHeightDemo.zh-CN";
import StyleTypographyLineHeightDemoEn from "./style-topics/StyleTypographyLineHeightDemo.en-US";
import styleTypographyLineHeightSourceZh from "./style-topics/StyleTypographyLineHeightDemo.zh-CN.tsx?raw";
import styleTypographyLineHeightSourceEn from "./style-topics/StyleTypographyLineHeightDemo.en-US.tsx?raw";

import StyleElevationClassDemoZh from "./style-topics/StyleElevationClassDemo.zh-CN";
import StyleElevationClassDemoEn from "./style-topics/StyleElevationClassDemo.en-US";
import styleElevationClassSourceZh from "./style-topics/StyleElevationClassDemo.zh-CN.tsx?raw";
import styleElevationClassSourceEn from "./style-topics/StyleElevationClassDemo.en-US.tsx?raw";

import StyleElevationDemoZh from "./style-topics/StyleElevationDemo.zh-CN";
import StyleElevationDemoEn from "./style-topics/StyleElevationDemo.en-US";
import styleElevationSourceZh from "./style-topics/StyleElevationDemo.zh-CN.tsx?raw";
import styleElevationSourceEn from "./style-topics/StyleElevationDemo.en-US.tsx?raw";

import AtomicStarterDemoZh from "./style-topics/AtomicStarterDemo.zh-CN";
import AtomicStarterDemoEn from "./style-topics/AtomicStarterDemo.en-US";
import atomicStarterSourceZh from "./style-topics/AtomicStarterDemo.zh-CN.tsx?raw";
import atomicStarterSourceEn from "./style-topics/AtomicStarterDemo.en-US.tsx?raw";

import AtomicOverviewDemoZh from "./style-topics/AtomicOverviewDemo.zh-CN";
import AtomicOverviewDemoEn from "./style-topics/AtomicOverviewDemo.en-US";
import atomicOverviewSourceZh from "./style-topics/AtomicOverviewDemo.zh-CN.tsx?raw";
import atomicOverviewSourceEn from "./style-topics/AtomicOverviewDemo.en-US.tsx?raw";

import AtomicColorsDemoZh from "./style-topics/AtomicColorsDemo.zh-CN";
import AtomicColorsDemoEn from "./style-topics/AtomicColorsDemo.en-US";
import atomicColorsSourceZh from "./style-topics/AtomicColorsDemo.zh-CN.tsx?raw";
import atomicColorsSourceEn from "./style-topics/AtomicColorsDemo.en-US.tsx?raw";

import AtomicFontSizeDemoZh from "./style-topics/AtomicFontSizeDemo.zh-CN";
import AtomicFontSizeDemoEn from "./style-topics/AtomicFontSizeDemo.en-US";
import atomicFontSizeSourceZh from "./style-topics/AtomicFontSizeDemo.zh-CN.tsx?raw";
import atomicFontSizeSourceEn from "./style-topics/AtomicFontSizeDemo.en-US.tsx?raw";

import AtomicSpacingDemoZh from "./style-topics/AtomicSpacingDemo.zh-CN";
import AtomicSpacingDemoEn from "./style-topics/AtomicSpacingDemo.en-US";
import atomicSpacingSourceZh from "./style-topics/AtomicSpacingDemo.zh-CN.tsx?raw";
import atomicSpacingSourceEn from "./style-topics/AtomicSpacingDemo.en-US.tsx?raw";

import AtomicBreakpointsDemoZh from "./style-topics/AtomicBreakpointsDemo.zh-CN";
import AtomicBreakpointsDemoEn from "./style-topics/AtomicBreakpointsDemo.en-US";
import atomicBreakpointsSourceZh from "./style-topics/AtomicBreakpointsDemo.zh-CN.tsx?raw";
import atomicBreakpointsSourceEn from "./style-topics/AtomicBreakpointsDemo.en-US.tsx?raw";

import AtomicCombinedDemoZh from "./style-topics/AtomicCombinedDemo.zh-CN";
import AtomicCombinedDemoEn from "./style-topics/AtomicCombinedDemo.en-US";
import atomicCombinedSourceZh from "./style-topics/AtomicCombinedDemo.zh-CN.tsx?raw";
import atomicCombinedSourceEn from "./style-topics/AtomicCombinedDemo.en-US.tsx?raw";

interface LocalizedDemoEntry {
  Component: { "zh-CN": ComponentType; "en-US": ComponentType };
  source: { "zh-CN": string; "en-US": string };
}

const styleDemoRegistry: Record<string, LocalizedDemoEntry> = {
  "utilities-overview": {
    Component: { "zh-CN": StyleUtilitiesDemoZh, "en-US": StyleUtilitiesDemoEn },
    source: { "zh-CN": styleUtilitiesSourceZh, "en-US": styleUtilitiesSourceEn },
  },
  "color-fill": {
    Component: { "zh-CN": StyleColorFillDemoZh, "en-US": StyleColorFillDemoEn },
    source: { "zh-CN": styleColorFillSourceZh, "en-US": styleColorFillSourceEn },
  },
  "color-border": {
    Component: { "zh-CN": StyleColorBorderDemoZh, "en-US": StyleColorBorderDemoEn },
    source: { "zh-CN": styleColorBorderSourceZh, "en-US": styleColorBorderSourceEn },
  },
  "color-text": {
    Component: { "zh-CN": StyleColorTextDemoZh, "en-US": StyleColorTextDemoEn },
    source: { "zh-CN": styleColorTextSourceZh, "en-US": styleColorTextSourceEn },
  },
  "color-background": {
    Component: { "zh-CN": StyleColorBackgroundDemoZh, "en-US": StyleColorBackgroundDemoEn },
    source: { "zh-CN": styleColorBackgroundSourceZh, "en-US": styleColorBackgroundSourceEn },
  },
  "palette-colors": {
    Component: { "zh-CN": StylePaletteDemoZh, "en-US": StylePaletteDemoEn },
    source: { "zh-CN": stylePaletteSourceZh, "en-US": stylePaletteSourceEn },
  },
  "typography-font": {
    Component: { "zh-CN": StyleTypographyFontDemoZh, "en-US": StyleTypographyFontDemoEn },
    source: { "zh-CN": styleTypographyFontSourceZh, "en-US": styleTypographyFontSourceEn },
  },
  "typography-font-size": {
    Component: { "zh-CN": StyleTypographySizeDemoZh, "en-US": StyleTypographySizeDemoEn },
    source: { "zh-CN": styleTypographySizeSourceZh, "en-US": styleTypographySizeSourceEn },
  },
  "typography-font-family": {
    Component: { "zh-CN": StyleTypographyFamilyDemoZh, "en-US": StyleTypographyFamilyDemoEn },
    source: { "zh-CN": styleTypographyFamilySourceZh, "en-US": styleTypographyFamilySourceEn },
  },
  "typography-font-weight": {
    Component: { "zh-CN": StyleTypographyWeightDemoZh, "en-US": StyleTypographyWeightDemoEn },
    source: { "zh-CN": styleTypographyWeightSourceZh, "en-US": styleTypographyWeightSourceEn },
  },
  "typography-text-align": {
    Component: { "zh-CN": StyleTypographyAlignDemoZh, "en-US": StyleTypographyAlignDemoEn },
    source: { "zh-CN": styleTypographyAlignSourceZh, "en-US": styleTypographyAlignSourceEn },
  },
  "typography-line-height": {
    Component: { "zh-CN": StyleTypographyLineHeightDemoZh, "en-US": StyleTypographyLineHeightDemoEn },
    source: { "zh-CN": styleTypographyLineHeightSourceZh, "en-US": styleTypographyLineHeightSourceEn },
  },
  "elevation-class": {
    Component: { "zh-CN": StyleElevationClassDemoZh, "en-US": StyleElevationClassDemoEn },
    source: { "zh-CN": styleElevationClassSourceZh, "en-US": styleElevationClassSourceEn },
  },
  "elevation-demo": {
    Component: { "zh-CN": StyleElevationDemoZh, "en-US": StyleElevationDemoEn },
    source: { "zh-CN": styleElevationSourceZh, "en-US": styleElevationSourceEn },
  },
  "atomic-starter": {
    Component: { "zh-CN": AtomicStarterDemoZh, "en-US": AtomicStarterDemoEn },
    source: { "zh-CN": atomicStarterSourceZh, "en-US": atomicStarterSourceEn },
  },
  "atomic-overview": {
    Component: { "zh-CN": AtomicOverviewDemoZh, "en-US": AtomicOverviewDemoEn },
    source: { "zh-CN": atomicOverviewSourceZh, "en-US": atomicOverviewSourceEn },
  },
  "atomic-colors": {
    Component: { "zh-CN": AtomicColorsDemoZh, "en-US": AtomicColorsDemoEn },
    source: { "zh-CN": atomicColorsSourceZh, "en-US": atomicColorsSourceEn },
  },
  "atomic-font-size": {
    Component: { "zh-CN": AtomicFontSizeDemoZh, "en-US": AtomicFontSizeDemoEn },
    source: { "zh-CN": atomicFontSizeSourceZh, "en-US": atomicFontSizeSourceEn },
  },
  "atomic-spacing": {
    Component: { "zh-CN": AtomicSpacingDemoZh, "en-US": AtomicSpacingDemoEn },
    source: { "zh-CN": atomicSpacingSourceZh, "en-US": atomicSpacingSourceEn },
  },
  "atomic-breakpoints": {
    Component: { "zh-CN": AtomicBreakpointsDemoZh, "en-US": AtomicBreakpointsDemoEn },
    source: { "zh-CN": atomicBreakpointsSourceZh, "en-US": atomicBreakpointsSourceEn },
  },
  "atomic-combined": {
    Component: { "zh-CN": AtomicCombinedDemoZh, "en-US": AtomicCombinedDemoEn },
    source: { "zh-CN": atomicCombinedSourceZh, "en-US": atomicCombinedSourceEn },
  },
};

export function renderStyleDemo(src: string, locale: "zh-CN" | "en-US", key: string) {
  const entry = styleDemoRegistry[src];
  if (!entry) return null;
  const Demo = entry.Component[locale];
  return (
    <section key={`style-demo-${key}`} className="example-card">
      <div className="docs-demo-content">
        <Demo />
      </div>
      <DemoSource locale={locale} source={entry.source[locale]} collapsible />
    </section>
  );
}

const topics: Record<
  StyleTopic,
  {
    heading: { "zh-CN": string; "en-US": string };
    reference: { "zh-CN": string; "en-US": string };
  }
> = {
  color: {
    heading: { "zh-CN": "颜色 Color", "en-US": "Style Color" },
    reference: { "zh-CN": colorChinese, "en-US": colorEnglish },
  },
  palette: {
    heading: { "zh-CN": "色板 Palette", "en-US": "Style Palette" },
    reference: { "zh-CN": paletteChinese, "en-US": paletteEnglish },
  },
  typography: {
    heading: { "zh-CN": "字体排版 Typography", "en-US": "Style Typography" },
    reference: { "zh-CN": typographyChinese, "en-US": typographyEnglish },
  },
  elevation: {
    heading: { "zh-CN": "海拔 Elevation", "en-US": "Style Elevation" },
    reference: { "zh-CN": elevationChinese, "en-US": elevationEnglish },
  },
  "atomic-css": {
    heading: { "zh-CN": "原子化 CSS", "en-US": "Atomic CSS" },
    reference: { "zh-CN": atomicCssChinese, "en-US": atomicCssEnglish },
  },
  "atomic-usage": {
    heading: { "zh-CN": "常用写法", "en-US": "Style Atomic Usage" },
    reference: { "zh-CN": atomicUsageChinese, "en-US": atomicUsageEnglish },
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
  const { reference } = topics[topic];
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
    </>
  );
}

export function StyleTopicPage({ english, topic }: { english: boolean; topic: StyleTopic }) {
  const locale = english ? "en-US" : "zh-CN";
  const { heading, reference } = topics[topic];
  return (
    <main id={`style-${topic}`} className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{heading[locale]}</h1>
      <ComponentApi
        page={"style-" + topic}
        english={english}
        reference={reference[locale]}
        renderDemo={(src, key) => renderStyleDemo(src, locale, key)}
      />
      {topic === "alignment" && <AlignmentVisuals english={english} />}
    </main>
  );
}
