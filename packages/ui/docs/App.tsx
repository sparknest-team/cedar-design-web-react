import { useDocsLocale } from "./i18n/use-docs-locale";
import { IconGithub, IconLanguage, IconPalette } from "@cedar-design/icons-react";
import { ComponentExamples, ExampleChapters, ExampleOutline, componentLinks } from "./ComponentExamples";
import { DocsNavigation, DocsSearch, type DocsSearchItem } from "@sparknest/ui-doc-preview-react";
import "@sparknest/ui-doc-preview-react/style.css";
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import navigation from "./component-navigation.json";
import {
  alarmPracticeRoute,
  approvalPracticeRoute,
  cardPracticeRoute,
  changelogRoute,
  configurationGuideRoute,
  controlledGuideRoute,
  dashboardPracticeRoute,
  dedicatedComponentPages,
  designTokensGuideRoute,
  detailPracticeRoute,
  docsHref,
  emptyValuesGuideRoute,
  formPracticeRoute,
  i18nGuideRoute,
  importOnDemandGuideRoute,
  isPracticeRoute,
  isShowcaseRoute,
  isToolsGuideRoute,
  landingRoute,
  listPracticeRoute,
  localizeDocsPath,
  mcpGuideRoute,
  platformGuideRoute,
  practicesRoute,
  quickstartRoute,
  readDocsLocation,
  referenceGuideRoute,
  resultPracticeRoute,
  schedulePracticeRoute,
  showcaseAsyncSelectionRoute,
  showcaseComponentsRoute,
  showcaseCrossPlatformRoute,
  showcaseDataWorkbenchRoute,
  showcaseFormsRoute,
  showcaseLoadingRoute,
  showcaseRoute,
  showcaseSchedulingRoute,
  showcaseStrengthsRoute,
  showcaseThemesRoute,
  skillsGuideRoute,
  strategyPracticeRoute,
  styleGuideRoute,
  styleGuideSection,
  styleTopics,
  styleUtilitiesRoute,
  toolsReferenceGuideRoute,
  toolsRoute,
  warehousePracticeRoute,
} from "./doc-routes";
import brandLogo from "./brand-logo.svg";
import InputPage from "./InputPage";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import {
  ChangelogOutline,
  ChangelogPage,
  ConfigurationGuideOutline,
  ConfigurationGuidePage,
  ControlledGuideOutline,
  ControlledGuidePage,
  DesignTokensOutline,
  DesignTokensPage,
  EmptyValuesGuideOutline,
  EmptyValuesGuidePage,
} from "./GuidePages";
import { HeaderSelect } from "./HeaderSelect";
import I18nGuidePage, { I18nGuideOutline } from "./I18nGuidePage";
import ImportOnDemandPage, { ImportOnDemandOutline } from "./ImportOnDemandPage";
import LandingPage from "./LandingPage";
import PlatformGuidePage, { PlatformGuideOutline } from "./PlatformGuidePage";
import { PracticesOutline, PracticesPage } from "./PracticesPage";
import QuickstartPage, { QuickstartOutline } from "./QuickstartPage";
import { ShowcaseOutline, ShowcasePage } from "./ShowcasePages";
import StyleGuide, { StyleGuideOutline } from "./StyleGuide";
import { temporalPageFor, temporalPageIds, temporalPages, temporalRoute, TemporalPage } from "./TemporalPage";
import { ToolsGuideOutline, ToolsGuideView, toolsNavItems, type ToolsPageId } from "./ToolsGuidePages";

const componentHome = "components/button";
const dedicatedPages = new Set(dedicatedComponentPages);

const startNavGroups: ReadonlyArray<{
  id: string;
  zh: string;
  en: string;
  items: ReadonlyArray<{ route: string; zh: string; en: string }>;
}> = [
  {
    id: "start",
    zh: "开始使用",
    en: "Getting started",
    items: [
      { route: quickstartRoute, zh: "安装与快速开始", en: "Installation and quick start" },
      { route: platformGuideRoute, zh: "平台选择与兼容性", en: "Platforms and compatibility" },
      { route: importOnDemandGuideRoute, zh: "按需引入", en: "Import on demand" },
    ],
  },
  {
    id: "conventions",
    zh: "配置与约定",
    en: "Configuration and conventions",
    items: [
      { route: configurationGuideRoute, zh: "默认值与全局配置", en: "Defaults and global configuration" },
      { route: controlledGuideRoute, zh: "受控与非受控", en: "Controlled and uncontrolled" },
      { route: emptyValuesGuideRoute, zh: "空值与阅读空文案", en: "Empty values and reading placeholders" },
      { route: i18nGuideRoute, zh: "国际化", en: "Internationalization" },
      { route: `${styleGuideRoute}/alignment`, zh: "容器与表单对齐", en: "Container and form alignment" },
    ],
  },
  {
    id: "foundations",
    zh: "主题与设计基础",
    en: "Themes and foundations",
    items: [
      { route: designTokensGuideRoute, zh: "设计变量", en: "Design Tokens" },
      { route: "components/themes", zh: "主题定制", en: "Theming" },
      { route: `${styleGuideRoute}/palette`, zh: "色板", en: "Palette" },
      { route: `${styleGuideRoute}/typography`, zh: "字体排版", en: "Typography" },
      { route: `${styleGuideRoute}/elevation`, zh: "阴影与层级", en: "Elevation" },
    ],
  },
  {
    id: "utilities",
    zh: "原子化与工具类",
    en: "Utilities and atomic CSS",
    items: [
      { route: styleUtilitiesRoute, zh: "工具类总览", en: "Utilities overview" },
      { route: `${styleGuideRoute}/color`, zh: "颜色工具类", en: "Color utilities" },
      { route: `${styleGuideRoute}/atomic-css`, zh: "原子化配置", en: "Atomic CSS Setup" },
      { route: `${styleGuideRoute}/atomic-usage`, zh: "常用写法", en: "Common patterns" },
    ],
  },
  {
    id: "showcase",
    zh: "特色与场景",
    en: "Features and scenarios",
    items: [
      { route: showcaseRoute, zh: "全部能力与场景", en: "All features and scenarios" },
      { route: showcaseStrengthsRoute, zh: "体系特色", en: "System features" },
      { route: showcaseCrossPlatformRoute, zh: "桌面与移动", en: "Desktop and mobile" },
      { route: showcaseFormsRoute, zh: "一致的表单体验", en: "Consistent forms" },
      { route: showcaseThemesRoute, zh: "主题与品牌", en: "Themes and branding" },
      { route: showcaseAsyncSelectionRoute, zh: "异步数据选择", en: "Async selection" },
      { route: showcaseLoadingRoute, zh: "加载与等待", en: "Loading and waiting" },
      { route: showcaseDataWorkbenchRoute, zh: "数据工作台", en: "Data workbench" },
      { route: showcaseSchedulingRoute, zh: "资源排期", en: "Resource scheduling" },
      { route: showcaseComponentsRoute, zh: "逐组件对照", en: "Component comparisons" },
    ],
  },
  {
    id: "practices",
    zh: "业务场景",
    en: "Business scenarios",
    items: [
      { route: practicesRoute, zh: "页面总览", en: "Page templates" },
      { route: dashboardPracticeRoute, zh: "工作台看板", en: "Operations dashboard" },
      { route: listPracticeRoute, zh: "查询列表页", en: "Query list" },
      { route: cardPracticeRoute, zh: "资源卡片页", en: "Resource cards" },
      { route: detailPracticeRoute, zh: "业务详情页", en: "Business detail" },
      { route: formPracticeRoute, zh: "分步表单页", en: "Step form" },
      { route: resultPracticeRoute, zh: "结果与异常页", en: "Results and recovery" },
      { route: alarmPracticeRoute, zh: "告警与工单运维", en: "Alarms and tickets" },
      { route: approvalPracticeRoute, zh: "审批与流程流转", en: "Approvals and workflows" },
      { route: warehousePracticeRoute, zh: "仓配与资产流转", en: "Warehouse and asset flow" },
      { route: strategyPracticeRoute, zh: "树形分类与策略配置", en: "Category tree and policy config" },
      { route: schedulePracticeRoute, zh: "巡检计划与排期", en: "Inspection scheduling" },
    ],
  },
  {
    id: "updates",
    zh: "更新与迁移",
    en: "Updates and migration",
    items: [{ route: changelogRoute, zh: "变更记录", en: "Changelog" }],
  },
];

function componentRoute(route: string) {
  return dedicatedPages.has(route) ? "components/" + route : route;
}

function componentAnchor(hash: string) {
  const temporal = temporalRoute(hash);
  if (temporal) return temporal.anchor;
  const [section, id, anchor] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) {
    return anchor ?? id;
  }
  return hash;
}

function repeatOutlineJump(event: MouseEvent<HTMLElement>) {
  if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
  if (!link || link.hash !== window.location.hash) return;
  const hash = link.hash.slice(1);
  const id = temporalRoute(hash)?.anchor ?? hash.split("/").at(-1);
  const target = id ? document.getElementById(id) : undefined;
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView();
}

const demoLinks = componentLinks.filter(({ route }) => {
  const id = route.split("/")[1];
  return (
    id !== "input" &&
    id !== "button" &&
    !styleGuideSection(route) &&
    !temporalPageFor(id) &&
    !(styleTopics as readonly string[]).includes(id)
  );
});

const available = new Map([
  ["button", { route: "button", name: "Button" }],
  ["input", { route: "input", name: "Input" }],
  ...temporalPageIds.map(id => [id, { route: id, name: temporalPages[id].name }] as const),
  ...demoLinks.map(link => [link.route.split("/")[1], link] as const),
] as const);
const catalogIds = new Set(navigation.components.map(component => component.id));
const nestedComponentRoutes = new Map([["components/theme-provider", "components/themes"]]);
const groupedNavigation = navigation.groups.flatMap(group => {
  const links = navigation.components.flatMap(component => {
    if (component.group !== group.id) return [];
    const link = available.get(component.id);
    if (!link || nestedComponentRoutes.has(link.route)) return [];
    const name = component.name.startsWith(link.name) ? component.name : link.name + " " + component.name;
    return [{ ...link, label: name }];
  });
  return links.length ? [{ ...group, links }] : [];
});
const additionalLinks = Array.from(available, ([id, link]) => ({ id, ...link }))
  .filter(link => !catalogIds.has(link.id) && !["themes", "context", "utils"].includes(link.id))
  .map(link => ({ ...link, label: link.name }));
if (additionalLinks.length)
  groupedNavigation.push({
    id: "additional",
    label: "补充示例",
    en: "Additional examples",
    links: additionalLinks,
  });

function currentPage(hash: string, fallback = "landing") {
  if (!hash || hash === "landing") return "landing";
  if (hash === quickstartRoute) return "start";
  if (hash === toolsRoute) return "tools";
  if (
    hash === referenceGuideRoute ||
    hash === mcpGuideRoute ||
    hash === skillsGuideRoute ||
    hash === toolsReferenceGuideRoute
  )
    return hash;
  if (isPracticeRoute(hash)) return hash;
  if (isShowcaseRoute(hash)) return hash;
  if (
    hash === i18nGuideRoute ||
    hash === importOnDemandGuideRoute ||
    hash === platformGuideRoute ||
    hash === configurationGuideRoute ||
    hash === controlledGuideRoute ||
    hash === emptyValuesGuideRoute ||
    hash === designTokensGuideRoute ||
    hash === changelogRoute
  )
    return hash;
  if (styleGuideSection(hash)) return styleGuideRoute;
  const [section, id] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) return id;
  const temporalPage = temporalRoute(hash)?.page;
  if (temporalPage) return temporalPage;
  const examplesRoute = hash.split("/", 2).join("/");
  if (demoLinks.some(link => link.route === examplesRoute)) return examplesRoute;
  if (hash === "start" || hash === "tools") return hash;
  if (hash.startsWith("input")) return "input";
  if (hash.startsWith("button-") || ["button", "basic", "appearance", "events", "loading", "group"].includes(hash))
    return "button";
  return fallback;
}

function readPreference(name: "language" | "direction" | "theme") {
  try {
    return localStorage.getItem(`cedar-react-docs-${name}`);
  } catch {
    return null;
  }
}

export default function Docs() {
  const [{ hash, page }, setRoute] = useState(() => {
    const { hash } = readDocsLocation(window.location);
    return { hash, page: currentPage(hash) };
  });
  const [temporalEnglish, setTemporalEnglish] = useState(
    () => (readDocsLocation(window.location).language ?? readPreference("language")) === "en-US",
  );
  const language = temporalEnglish ? "en-US" : "zh-CN";
  useDocsLocale(language);
  const href = (route: string) => docsHref(route, language);
  const anchor = componentAnchor(hash);
  const temporalPage = temporalPageIds.find(id => id === page);
  const examplesPage = page.startsWith("components/");
  const exampleComponent = examplesPage ? page.slice("components/".length) : "";
  const practice = isPracticeRoute(page);
  const showcase = isShowcaseRoute(page);
  const toolsPage = page === "tools" || isToolsGuideRoute(page) ? (page as ToolsPageId) : undefined;
  const isStartPage =
    page === "start" ||
    page === styleGuideRoute ||
    page === i18nGuideRoute ||
    page === importOnDemandGuideRoute ||
    page === platformGuideRoute ||
    page === configurationGuideRoute ||
    page === controlledGuideRoute ||
    page === emptyValuesGuideRoute ||
    page === designTokensGuideRoute ||
    page === changelogRoute ||
    practice ||
    showcase ||
    page === "components/themes";
  const section = page === "landing" ? "landing" : isStartPage ? "start" : toolsPage ? "tools" : "components";
  const activeStyleSection = page === styleGuideRoute ? (styleGuideSection(hash) ?? "style") : undefined;
  const activeStartRoute =
    page === "start"
      ? quickstartRoute
      : page === styleGuideRoute
        ? activeStyleSection === "style" || activeStyleSection === "utilities"
          ? styleUtilitiesRoute
          : `${styleGuideRoute}/${activeStyleSection}`
        : page;
  const canonicalStartRoute =
    page === "start"
      ? quickstartRoute
      : page === styleGuideRoute
        ? activeStyleSection === "style"
          ? styleGuideRoute
          : `${styleGuideRoute}/${activeStyleSection}`
        : page;

  const updateRoute = useCallback(() => {
    const { hash: nextHash, language } = readDocsLocation(window.location);
    setRoute(previous => ({
      hash: nextHash,
      page: currentPage(nextHash, nextHash ? previous.page : "landing"),
    }));
    if (language) setTemporalEnglish(language === "en-US");
  }, []);

  useEffect(() => {
    const { pathname, search, hash } = window.location;
    if (readDocsLocation({ pathname, hash }).language || hash || !/\/(?:index\.html)?$/.test(pathname)) return;
    if (/\/(?:zh-CN|en-US)\//.test(pathname)) return;
    const localized = localizeDocsPath(pathname, language);
    if (localized && localized !== pathname) {
      window.history.replaceState(window.history.state, "", localized + search);
    }
    // Only normalize a bare docs root URL on initial mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback(
    (url: string) => {
      window.history.pushState(null, "", url);
      updateRoute();
    },
    [updateRoute],
  );

  useEffect(() => {
    function followDocsLink(event: globalThis.MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-docs-link][href^="/"]');
      if (!link || link.origin !== window.location.origin) return;
      event.preventDefault();
      if (link.href !== window.location.href) navigate(link.href);
    }
    document.addEventListener("click", followDocsLink);
    window.addEventListener("hashchange", updateRoute);
    window.addEventListener("popstate", updateRoute);
    return () => {
      document.removeEventListener("click", followDocsLink);
      window.removeEventListener("hashchange", updateRoute);
      window.removeEventListener("popstate", updateRoute);
    };
  }, [navigate, updateRoute]);

  useEffect(() => {
    const styleSection = styleGuideSection(hash);
    if (styleSection === "utilities" && window.location.hash === "#utilities") {
      document.getElementById("utilities")?.scrollIntoView();
    } else if (examplesPage && hash.startsWith(page + "/")) {
      const targetId = hash.slice(page.length + 1);
      const frame = requestAnimationFrame(() =>
        (document.getElementById(targetId) ?? document.getElementById(exampleComponent + "-" + targetId))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    } else if (
      page === "landing" ||
      hash === page ||
      hash === "components/" + page ||
      hash === quickstartRoute ||
      hash === toolsRoute ||
      styleSection
    ) {
      window.scrollTo(0, 0);
    } else if (
      hash.startsWith("components/" + page + "/") ||
      temporalPage === page ||
      /^(button-|input-)/.test(anchor)
    ) {
      (document.getElementById(anchor) ?? document.getElementById(page + "-" + anchor))?.scrollIntoView();
    }
  }, [anchor, exampleComponent, examplesPage, hash, page, temporalPage]);

  const tocRef = useRef<HTMLElement>(null);
  const [activeOutlineId, setActiveOutlineId] = useState("");
  useEffect(() => {
    function resolveAnchorId(href: string) {
      const value = href.replace(/^#/, "");
      return temporalRoute(value)?.anchor ?? value.split("/").at(-1) ?? "";
    }
    function syncActive() {
      const nav = tocRef.current;
      if (!nav) return;
      const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
      if (!links.length) {
        setActiveOutlineId("");
        return;
      }
      const ids = links.map(link => resolveAnchorId(link.getAttribute("href") ?? "")).filter(Boolean);
      let current = ids[0] ?? "";
      for (const id of ids) {
        const target = document.getElementById(id);
        if (!target) continue;
        if (target.getBoundingClientRect().top <= 120) {
          current = id;
        } else {
          break;
        }
      }
      setActiveOutlineId(current);
    }
    let raf = 0;
    function onScroll() {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        syncActive();
      });
    }
    syncActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [page, temporalEnglish, hash]);

  const [dark, setDark] = useState(() => readPreference("theme") === "dark");
  const [rtl, setRtl] = useState(() => readPreference("direction") === "rtl");
  useLayoutEffect(() => {
    const root = document.documentElement;
    const mode = dark ? "dark" : "light";
    root.lang = temporalEnglish ? "en-US" : "zh-CN";
    root.dir = rtl ? "rtl" : "ltr";
    root.setAttribute("cedar-theme", mode);
    root.dataset.theme = mode;
    root.dataset.docsBrand = "default";
    root.style.setProperty("color-scheme", mode);
    try {
      localStorage.setItem("cedar-react-docs-language", root.lang);
      localStorage.setItem("cedar-react-docs-direction", root.dir);
      localStorage.setItem("cedar-react-docs-theme", mode);
    } catch {
      // The current selection still applies when browser storage is unavailable.
    }
  }, [temporalEnglish, rtl, dark]);

  const searchItems = useMemo<DocsSearchItem[]>(() => {
    const hasThemesInNav = groupedNavigation.some(group => group.links.some(link => link.route === "components/themes"));
    return [
      ...startNavGroups.flatMap(group =>
        group.items
          .filter(item => !(item.route === "components/themes" && hasThemesInNav))
          .map(item => ({
            path: item.route,
            title: temporalEnglish ? item.en : item.zh,
            category: temporalEnglish ? group.en : group.zh,
            lang: language,
          })),
      ),
      ...toolsNavItems.map(item => ({
        path: item.route,
        title: temporalEnglish ? item.en : item.zh,
        category: temporalEnglish ? "AI and tools" : "AI 与工具",
        lang: language,
      })),
      ...groupedNavigation.flatMap(group =>
        group.links.map(link => ({
          path: componentRoute(link.route),
          title: temporalEnglish ? link.name : link.label,
          category: temporalEnglish ? group.en : group.label,
          lang: language,
        })),
      ),
    ];
  }, [language, temporalEnglish]);

  return (
    <>
      <a href="#main-content" className="ds-skip-link">
        {temporalEnglish ? "Skip to main content" : "跳至主要内容"}
      </a>
      <header className="site-header">
        <a className="brand" data-docs-link href={href(landingRoute)}>
          <img src={brandLogo} alt="" className="site-logo" />
          <strong>
            Cedar Design Web <small>React</small>
          </strong>
        </a>
        <DocsNavigation
          className="site-tabs"
          label={temporalEnglish ? "Main navigation" : "主导航"}
          sidebar={
            section === "start" || section === "landing" ? (
              <div className="drawer-sidebar-list">
                {startNavGroups.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                    {group.items.map(item => (
                      <a
                        key={item.route}
                        data-docs-link
                        href={href(item.route)}
                        className={section === "start" && activeStartRoute === item.route ? "active" : undefined}
                      >
                        {temporalEnglish ? item.en : item.zh}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            ) : section === "tools" ? (
              <div className="drawer-sidebar-list">
                <p className="nav-label">{temporalEnglish ? "AI and tools" : "AI 与工具"}</p>
                {toolsNavItems.map(item => (
                  <a
                    key={item.route}
                    data-docs-link
                    href={href(item.route)}
                    className={page === item.pageId ? "active" : undefined}
                  >
                    {temporalEnglish ? item.en : item.zh}
                  </a>
                ))}
              </div>
            ) : (
              <div className="drawer-sidebar-list">
                {groupedNavigation.map(group => (
                  <Fragment key={group.id}>
                    <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
                    {group.links.map(link => (
                      <a
                        key={link.route}
                        data-docs-link
                        href={href(componentRoute(link.route))}
                        className={(nestedComponentRoutes.get(page) ?? page) === link.route ? "active" : undefined}
                      >
                        {temporalEnglish ? link.name : link.label}
                      </a>
                    ))}
                  </Fragment>
                ))}
              </div>
            )
          }
          extras={
            <>
              <div className="drawer-tool-group">
                <span className="drawer-tool-label">{temporalEnglish ? "Direction" : "阅读方向"}</span>
                <button
                  type="button"
                  className="drawer-tool-pill"
                  onClick={() => setRtl(value => !value)}
                  aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}
                >
                  {rtl ? "RTL ←" : "LTR →"}
                </button>
              </div>
              <a
                href="https://github.com/sparknest-team/cedar-design-web-react"
                className="drawer-tool-pill"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
              >
                <IconGithub aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </>
          }
        >
          {[
            { section: "start", route: quickstartRoute, label: temporalEnglish ? "Getting started" : "开始使用" },
            { section: "components", route: componentHome, label: temporalEnglish ? "Components" : "组件" },
            { section: "tools", route: toolsRoute, label: temporalEnglish ? "AI and tools" : "AI 与工具" },
          ].map(entry => (
            <a
              key={entry.route}
              data-docs-link
              href={href(entry.route)}
              aria-current={section === entry.section ? "page" : undefined}
            >
              {entry.label}
            </a>
          ))}
          <a
            href="https://themes.cedar.show/react/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {temporalEnglish ? "Themes" : "主题广场"}
          </a>
        </DocsNavigation>
        <div className="site-actions">
          <DocsSearch
            items={searchItems}
            locale={language}
            resolveHref={item => href(item.path)}
            onSelect={item => navigate(href(item.path))}
          />
          <button
            type="button"
            className="site-action site-direction"
            onClick={() => setRtl(value => !value)}
            aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}
          >
            {rtl ? "RTL ←" : "LTR →"}
          </button>
          <a
            href="https://github.com/sparknest-team/cedar-design-web-react"
            className="site-action site-github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
            title={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
          >
            <IconGithub aria-hidden="true" />
          </a>
          <HeaderSelect
            label={temporalEnglish ? "Theme" : "主题"}
            icon={<IconPalette aria-hidden="true" />}
            value={dark ? "dark" : "light"}
            options={[
              { value: "light", label: temporalEnglish ? "Default Light" : "默认亮色" },
              { value: "dark", label: temporalEnglish ? "Default Dark" : "默认暗色" },
            ]}
            onChange={value => setDark(value === "dark")}
          />
          <HeaderSelect
            label={temporalEnglish ? "Language" : "语言"}
            icon={<IconLanguage aria-hidden="true" />}
            value={temporalEnglish ? "en-US" : "zh-CN"}
            options={[
              { value: "zh-CN", label: "中文" },
              { value: "en-US", label: "English" },
            ]}
            onChange={value => {
              const nextLang = value === "en-US" ? "en-US" : "zh-CN";
              const { pathname, search, hash } = window.location;
              const canonicalRoute =
                section === "landing"
                  ? undefined
                  : section === "start"
                    ? canonicalStartRoute
                    : page === "tools"
                      ? toolsRoute
                      : componentRoute(page);
              const localized = localizeDocsPath(pathname, nextLang, canonicalRoute);
              if (localized && localized !== pathname) {
                window.history.replaceState(window.history.state, "", localized + search + hash);
              }
              setTemporalEnglish(nextLang === "en-US");
            }}
          />
        </div>
      </header>
      <div id="main-content" tabIndex={-1} style={{ display: "contents" }}>
        {section === "landing" ? (
          <div className="layout layout--no-sidebar">
            <LandingPage english={temporalEnglish} />
          </div>
        ) : section === "start" ? (
          <div className="layout">
            <div className="mobile-components">
              <label>
                {temporalEnglish ? "Getting started" : "开始使用"}
                <select
                  className="mobile-components-select"
                  value={href(activeStartRoute)}
                  onChange={event => navigate(event.target.value)}
                >
                  {startNavGroups.map(group => (
                    <optgroup key={group.id} label={temporalEnglish ? group.en : group.zh}>
                      {group.items.map(item => (
                        <option key={item.route} value={href(item.route)}>
                          {temporalEnglish ? item.en : item.zh}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "Getting started navigation" : "开始使用导航"}
            >
              {startNavGroups.map(group => (
                <Fragment key={group.id}>
                  <p className="nav-label">{temporalEnglish ? group.en : group.zh}</p>
                  {group.items.map(item => (
                    <a
                      key={item.route}
                      data-docs-link
                      href={href(item.route)}
                      className={activeStartRoute === item.route ? "active" : undefined}
                      aria-current={activeStartRoute === item.route ? "page" : undefined}
                    >
                      {temporalEnglish ? item.en : item.zh}
                    </a>
                  ))}
                </Fragment>
              ))}
            </nav>
            {page === styleGuideRoute ? (
              <StyleGuide english={temporalEnglish} section={styleGuideSection(hash)} />
            ) : page === importOnDemandGuideRoute ? (
              <ImportOnDemandPage english={temporalEnglish} />
            ) : page === platformGuideRoute ? (
              <PlatformGuidePage english={temporalEnglish} />
            ) : page === configurationGuideRoute ? (
              <ConfigurationGuidePage english={temporalEnglish} />
            ) : page === controlledGuideRoute ? (
              <ControlledGuidePage english={temporalEnglish} />
            ) : page === emptyValuesGuideRoute ? (
              <EmptyValuesGuidePage english={temporalEnglish} />
            ) : page === i18nGuideRoute ? (
              <I18nGuidePage english={temporalEnglish} />
            ) : page === designTokensGuideRoute ? (
              <DesignTokensPage english={temporalEnglish} />
            ) : page === changelogRoute ? (
              <ChangelogPage english={temporalEnglish} />
            ) : page === "components/themes" ? (
              <ComponentExamples route={page} english={temporalEnglish} />
            ) : showcase ? (
              <ShowcasePage english={temporalEnglish} route={page} />
            ) : practice ? (
              <PracticesPage english={temporalEnglish} route={page} />
            ) : (
              <QuickstartPage english={temporalEnglish} componentHome={componentHome} />
            )}
            <nav
              ref={tocRef}
              className="toc"
              onClick={repeatOutlineJump}
              aria-label={temporalEnglish ? "On this page" : "本页目录"}
            >
              {page === styleGuideRoute ? (
                <StyleGuideOutline
                  english={temporalEnglish}
                  section={styleGuideSection(hash)}
                  activeId={activeOutlineId}
                />
              ) : page === importOnDemandGuideRoute ? (
                <ImportOnDemandOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === platformGuideRoute ? (
                <PlatformGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === configurationGuideRoute ? (
                <ConfigurationGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === controlledGuideRoute ? (
                <ControlledGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === emptyValuesGuideRoute ? (
                <EmptyValuesGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === i18nGuideRoute ? (
                <I18nGuideOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === designTokensGuideRoute ? (
                <DesignTokensOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === changelogRoute ? (
                <ChangelogOutline english={temporalEnglish} activeId={activeOutlineId} />
              ) : page === "components/themes" ? (
                <>
                  <ExampleOutline id="themes" english={temporalEnglish} route={page} activeId={activeOutlineId} />
                  <ComponentApiOutline
                    page="themes"
                    english={temporalEnglish}
                    route={page}
                    activeId={activeOutlineId}
                  />
                </>
              ) : showcase ? (
                <ShowcaseOutline english={temporalEnglish} route={page} activeId={activeOutlineId} />
              ) : practice ? (
                <PracticesOutline english={temporalEnglish} route={page} activeId={activeOutlineId} />
              ) : (
                <QuickstartOutline english={temporalEnglish} activeId={activeOutlineId} />
              )}
            </nav>
          </div>
        ) : toolsPage ? (
          <div className="layout">
            <div className="mobile-components">
              <label>
                {temporalEnglish ? "AI and tools" : "AI 与工具"}
                <select
                  className="mobile-components-select"
                  value={href(toolsPage === "tools" ? toolsRoute : toolsPage)}
                  onChange={event => navigate(event.target.value)}
                >
                  {toolsNavItems.map(item => (
                    <option key={item.route} value={href(item.route)}>
                      {temporalEnglish ? item.en : item.zh}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "AI and tools navigation" : "AI 与工具导航"}
            >
              <p className="nav-label">{temporalEnglish ? "AI and tools" : "AI 与工具"}</p>
              {toolsNavItems.map(item => (
                <a
                  key={item.route}
                  data-docs-link
                  href={href(item.route)}
                  className={toolsPage === item.pageId ? "active" : undefined}
                  aria-current={toolsPage === item.pageId ? "page" : undefined}
                >
                  {temporalEnglish ? item.en : item.zh}
                </a>
              ))}
            </nav>
            <ToolsGuideView page={toolsPage} english={temporalEnglish} />
            <nav
              ref={tocRef}
              className="toc"
              onClick={repeatOutlineJump}
              aria-label={temporalEnglish ? "On this page" : "本页目录"}
            >
              <ToolsGuideOutline page={toolsPage} english={temporalEnglish} activeId={activeOutlineId} />
            </nav>
          </div>
        ) : (
          <div className="layout">
            <div className="mobile-components">
              <label>
                {temporalEnglish ? "Find a component" : "查找组件"}
                <select
                  className="mobile-components-select"
                  value={href(componentRoute(nestedComponentRoutes.get(page) ?? page))}
                  onChange={event => navigate(event.target.value)}
                >
                  {groupedNavigation.map(group => (
                    <optgroup key={group.id} label={temporalEnglish ? group.en : group.label}>
                      {group.links.map(link => (
                        <option key={link.route} value={href(componentRoute(link.route))}>
                          {temporalEnglish ? link.name : link.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>
            <nav
              className="component-sidebar"
              aria-label={temporalEnglish ? "Component navigation" : "组件导航"}
            >
              {groupedNavigation.map(group => (
                <Fragment key={group.id}>
                  <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
                  {group.links.map(link => (
                    <a
                      key={link.route}
                      data-docs-link
                      href={href(componentRoute(link.route))}
                      className={(nestedComponentRoutes.get(page) ?? page) === link.route ? "active" : undefined}
                      aria-current={page === link.route ? "page" : undefined}
                    >
                      {temporalEnglish ? link.name : link.label}
                    </a>
                  ))}
                </Fragment>
              ))}
            </nav>
            {page.startsWith("components/") ? (
              <ComponentExamples route={page} english={temporalEnglish} />
            ) : temporalPage ? (
              <TemporalPage key={temporalPage} page={temporalPage} english={temporalEnglish} />
            ) : page === "input" ? (
              <InputPage english={temporalEnglish} />
            ) : (
              <main id="button" className="ds-md-doc" lang={temporalEnglish ? "en-US" : "zh-CN"}>
                <h1 className="ds-md-heading ds-md-h1">{temporalEnglish ? "Button" : "Button 按钮"}</h1>
                <ExampleChapters id="button" english={temporalEnglish} />
                <ComponentApi page="button" english={temporalEnglish} />
              </main>
            )}
            <nav
              ref={tocRef}
              className="toc"
              onClick={repeatOutlineJump}
              aria-label={temporalEnglish ? "On this page" : "本页目录"}
            >
              {examplesPage ? (
                <>
                  <ExampleOutline
                    id={exampleComponent}
                    english={temporalEnglish}
                    route={page}
                    activeId={activeOutlineId}
                  />
                  <ComponentApiOutline
                    page={exampleComponent}
                    english={temporalEnglish}
                    route={page}
                    activeId={activeOutlineId}
                  />
                </>
              ) : temporalPage || page === "button" || page === "input" ? (
                <>
                  <ExampleOutline
                    id={page}
                    english={temporalEnglish}
                    route={temporalPage ? undefined : "components/" + page}
                    activeId={activeOutlineId}
                  />
                  <ComponentApiOutline
                    page={page}
                    english={temporalEnglish}
                    route={temporalPage ? undefined : componentRoute(page)}
                    activeId={activeOutlineId}
                  />
                </>
              ) : null}
            </nav>
          </div>
        )}
      </div>
    </>
  );
}
