import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { LocalizedExample } from "./ComponentExamples";

import configurationZh from "./configuration/guide.zh-CN.md?raw";
import configurationEn from "./configuration/guide.en-US.md?raw";
import controlledZh from "./controlled-uncontrolled/guide.zh-CN.md?raw";
import controlledEn from "./controlled-uncontrolled/guide.en-US.md?raw";
import emptyValuesZh from "./empty-values/guide.zh-CN.md?raw";
import emptyValuesEn from "./empty-values/guide.en-US.md?raw";
import designTokensZh from "./design-tokens/guide.zh-CN.md?raw";
import designTokensEn from "./design-tokens/guide.en-US.md?raw";
import changelogRaw from "../CHANGELOG.md?raw";

const normalizedChangelog = changelogRaw.replace(/^#\s+[^\n]+\n+/, "");

function SimpleGuideOutline({
  page,
  english,
  activeId,
  zh,
  en,
}: {
  page: string;
  english: boolean;
  activeId?: string;
  zh: string;
  en: string;
}) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page={page}
        english={english}
        activeId={activeId}
        reference={english ? en : zh}
      />
    </>
  );
}

export function ConfigurationGuideOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <SimpleGuideOutline
      page="configuration"
      english={english}
      activeId={activeId}
      zh={configurationZh}
      en={configurationEn}
    />
  );
}

export function ConfigurationGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main id="configuration" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english ? "Defaults and global configuration" : "默认值与全局配置"}
      </h1>
      <ComponentApi
        page="configuration"
        english={english}
        reference={english ? configurationEn : configurationZh}
      />
    </main>
  );
}

export function ControlledGuideOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <SimpleGuideOutline
      page="controlled-uncontrolled"
      english={english}
      activeId={activeId}
      zh={controlledZh}
      en={controlledEn}
    />
  );
}

export function ControlledGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main id="controlled-uncontrolled" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english
          ? "Controlled state, defaults and clear values"
          : "受控、非受控与清空值：从操作结果理解"}
      </h1>
      <ComponentApi
        page="controlled-uncontrolled"
        english={english}
        reference={english ? controlledEn : controlledZh}
      />
    </main>
  );
}

export function EmptyValuesGuideOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <SimpleGuideOutline
      page="empty-values"
      english={english}
      activeId={activeId}
      zh={emptyValuesZh}
      en={emptyValuesEn}
    />
  );
}

export function EmptyValuesGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main id="empty-values" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english
          ? "Empty recognition, clear output and reading placeholders"
          : "空值识别、清空输出与阅读空文案"}
      </h1>
      <ConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        <ComponentApi
          page="empty-values"
          english={english}
          reference={english ? emptyValuesEn : emptyValuesZh}
          renderDemo={(src, key) => (
            <div className="example-card" key={`demo-${key}`}>
              <LocalizedExample path={src} locale={locale} />
            </div>
          )}
        />
      </ConfigProvider>
    </main>
  );
}

export function DesignTokensOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <SimpleGuideOutline
      page="design-tokens"
      english={english}
      activeId={activeId}
      zh={designTokensZh}
      en={designTokensEn}
    />
  );
}

export function DesignTokensPage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main id="design-tokens" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">
        {english ? "Design Tokens and CSS Variables" : "Design Token 与 CSS 变量"}
      </h1>
      <ComponentApi
        page="design-tokens"
        english={english}
        reference={english ? designTokensEn : designTokensZh}
      />
    </main>
  );
}

export function ChangelogOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <SimpleGuideOutline
      page="changelog"
      english={english}
      activeId={activeId}
      zh={normalizedChangelog}
      en={normalizedChangelog}
    />
  );
}

export function ChangelogPage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  return (
    <main id="changelog" className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Changelog" : "变更记录"}</h1>
      <ComponentApi page="changelog" english={english} reference={normalizedChangelog} />
    </main>
  );
}
