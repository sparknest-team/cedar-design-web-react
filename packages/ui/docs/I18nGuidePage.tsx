import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import EnglishDemo from "./i18n/LocaleSwitchDemo.en-US";
import ChineseDemo from "./i18n/LocaleSwitchDemo.zh-CN";
import englishSource from "./i18n/LocaleSwitchDemo.en-US.tsx?raw";
import chineseSource from "./i18n/LocaleSwitchDemo.zh-CN.tsx?raw";
import englishGuide from "./i18n/guide.en-US.md?raw";
import chineseGuide from "./i18n/guide.zh-CN.md?raw";

const chineseApi = `## API {#i18n-api-reference}

### ConfigProvider 语言与方向 Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| \`locale\` | 当前子树的完整语言包；省略时沿最近父级 \`ConfigProvider\` 继承，最终回退到全局语言 | \`CedarLang\` | \`-\` |
| \`dir\` | 当前子树及 Portal 浮层的阅读方向；省略时继承外层方向作用域 | \`'ltr' \\| 'rtl'\` | 继承外层 |
| \`children\` | 子树内容 | \`ReactNode\` | \`-\` |

### 全局国际化方法

以下方法可从 \`@cedar-design/ui-react/locale\` 或包根 \`@cedar-design/ui-react\` 导入：

| 方法 | 签名 | 说明 |
| --- | --- | --- |
| \`addI18nMessages\` | \`(messages: CedarI18nMessages, options?: { overwrite?: boolean }) => void\` | 注册一套或多套全局语言包；默认保留同名已注册语言，传入 \`{ overwrite: true }\` 时整包替换 |
| \`useLocale\` | \`(locale: string) => void\` | 同步命令式切换全局激活语言编码（可在初始化或事件回调中调用）；仅接受已注册语言 |
| \`getLocale\` | \`() => string\` | 返回当前全局激活语言编码（默认 \`'zh-CN'\`，不反映局部 \`ConfigProvider\` 的覆盖值） |

> 内部边界说明：\`useI18n\` 供组件库内部读取上下文词条（支持点路径如 \`datePicker.now\` 与 \`{0}\` 位置参数替换），不作为业务应用层的通用 i18n 文案框架。

## Types

\`\`\`ts
import {
  ConfigProvider,
  addI18nMessages,
  getLocale,
  useLocale,
  type CedarCalendarLang,
  type CedarI18nMessages,
  type CedarLang,
  type CedarSchedulerLang,
  type ConfigProviderProps,
  type ValidateMessage,
} from "@cedar-design/ui-react";

import cedarZhCN from "@cedar-design/ui-react/locale/zh-CN";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarZhTW from "@cedar-design/ui-react/locale/zh-TW";
import cedarZhHK from "@cedar-design/ui-react/locale/zh-HK";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";
import cedarFaIR from "@cedar-design/ui-react/locale/fa-IR";
\`\`\`
`;

const englishApi = `## API {#i18n-api-reference}

### ConfigProvider Locale and Direction Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| \`locale\` | Complete language pack for the wrapped subtree; inherits from the nearest parent \`ConfigProvider\` and falls back to the global locale | \`CedarLang\` | \`-\` |
| \`dir\` | Reading direction for the subtree and its portaled overlays; inherits outer direction scope when omitted | \`'ltr' \\| 'rtl'\` | Inherited |
| \`children\` | Wrapped React subtree | \`ReactNode\` | \`-\` |

### Global Internationalization Functions

Importable from \`@cedar-design/ui-react/locale\` or \`@cedar-design/ui-react\`:

| Function | Signature | Description |
| --- | --- | --- |
| \`addI18nMessages\` | \`(messages: CedarI18nMessages, options?: { overwrite?: boolean }) => void\` | Registers one or more global language packs; preserves existing keys unless \`{ overwrite: true }\` is passed |
| \`useLocale\` | \`(locale: string) => void\` | Imperatively switches the global active locale code; accepts only registered locales |
| \`getLocale\` | \`() => string\` | Returns the active global locale code (defaults to \`'zh-CN'\`; ignores local \`ConfigProvider\` overrides) |

> Internal boundary: \`useI18n\` is an internal component helper supporting dotted paths (e.g. \`datePicker.now\`) and \`{0}\` positional placeholders; it is not intended as a general-purpose application i18n framework.

## Types

\`\`\`ts
import {
  ConfigProvider,
  addI18nMessages,
  getLocale,
  useLocale,
  type CedarCalendarLang,
  type CedarI18nMessages,
  type CedarLang,
  type CedarSchedulerLang,
  type ConfigProviderProps,
  type ValidateMessage,
} from "@cedar-design/ui-react";

import cedarZhCN from "@cedar-design/ui-react/locale/zh-CN";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarZhTW from "@cedar-design/ui-react/locale/zh-TW";
import cedarZhHK from "@cedar-design/ui-react/locale/zh-HK";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";
import cedarFaIR from "@cedar-design/ui-react/locale/fa-IR";
\`\`\`
`;

export function I18nGuideOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page="i18n"
        english={english}
        activeId={activeId}
        reference={english ? englishGuide : chineseGuide}
      />
      <a href="#i18n-example" className={activeId === "i18n-example" ? "active" : undefined}>
        {english ? "Basic examples" : "基础示例"}
      </a>
      <ComponentApiOutline
        page="i18n-ref"
        english={english}
        activeId={activeId}
        reference={english ? englishApi : chineseApi}
      />
    </>
  );
}

export default function I18nGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Internationalization" : "国际化"}</h1>
      <ComponentApi page="i18n" english={english} reference={english ? englishGuide : chineseGuide} />
      <h2 id="i18n-example" className="ds-md-heading ds-md-h2">
        {english ? "Basic examples" : "基础示例"}
      </h2>
      <h3 className="ds-md-heading ds-md-h3">
        {english ? "Local language comparison" : "局部语言对照"}
      </h3>
      <section className="example-card">
        <div className="docs-demo-content">
          <Demo />
        </div>
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <ComponentApi page="i18n-ref" english={english} reference={english ? englishApi : chineseApi} />
    </main>
  );
}
