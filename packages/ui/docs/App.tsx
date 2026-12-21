import { useDocsLocale } from "./i18n/use-docs-locale";
import { IconGithub, IconLanguage, IconPalette } from "@cedar-design/icons-react";
import { ComponentExamples, ExampleChapters, ExampleOutline, componentLinks } from "./ComponentExamples";
import { DocsNavigation, DocsSearch, type DocsSearchItem } from "@sparknest/ui-doc-preview-react";
import "@sparknest/ui-doc-preview-react/style.css";
import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import navigation from "./component-navigation.json";
import { dedicatedComponentPages, docsHref, i18nGuideRoute, isPracticeRoute, localizeDocsPath, mcpGuideRoute, practicePages, practicesRoute, quickstartRoute, readDocsLocation, referenceGuideRoute, styleGuideRoute, styleGuideSection, styleTopics, toolsRoute } from "./doc-routes";
import brandLogo from "./brand-logo.svg";
import LayoutPage from "./LayoutPage";
import InputPage from "./InputPage";
import { ComponentApi, hasComponentApi } from "./ComponentApi";
import { HeaderSelect } from "./HeaderSelect";
import I18nGuidePage from "./I18nGuidePage";
import { AiGuidePage, McpGuidePage, ReferenceGuidePage } from "./ToolsGuidePages";
import { PracticesPage } from "./PracticesPage";
import QuickstartPage from "./QuickstartPage";
import StyleGuide from "./StyleGuide";
import { temporalPageFor, temporalPageIds, temporalPages, temporalRoute, TemporalPage } from "./TemporalPage";

const componentHome = "components/button";
const dedicatedPages = new Set(dedicatedComponentPages);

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

const demoLinks = componentLinks.filter(({route}) => {
  const id = route.split("/")[1];
  return id !== "input" && id !== "button" && !styleGuideSection(route) && !temporalPageFor(id) && !(styleTopics as readonly string[]).includes(id);
});


const available = new Map([
  ["button", {route: "button", name: "Button"}],
  ["input", {route: "input", name: "Input"}],
  ...temporalPageIds.map(id => [id, {route: id, name: temporalPages[id].name}] as const),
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
    return [{...link, label: name}];
  });
  return links.length ? [{...group, links}] : [];
});
const additionalLinks = Array.from(available, ([id, link]) => ({id, ...link}))
  .filter(link => !catalogIds.has(link.id) && !["themes", "context", "utils"].includes(link.id))
  .map(link => ({...link, label: link.name}));
if (additionalLinks.length) groupedNavigation.push({
  id: "additional", label: "补充示例", en: "Additional examples", links: additionalLinks,
});

function currentPage(hash: string, fallback = "button") {
  if (hash === quickstartRoute) return "start";
  if (hash === toolsRoute) return "tools";
  if (hash === referenceGuideRoute || hash === mcpGuideRoute) return hash;
  if (isPracticeRoute(hash)) return hash;
  if (hash === i18nGuideRoute) return i18nGuideRoute;
  if (styleGuideSection(hash)) return styleGuideRoute;
  const [section, id] = hash.split("/");
  if (section === "components" && dedicatedPages.has(id)) return id;
  const temporalPage = temporalRoute(hash)?.page;
  if (temporalPage) return temporalPage;
  const examplesRoute = hash.split("/", 2).join("/");
  if (demoLinks.some(link => link.route === examplesRoute)) return examplesRoute;
  if (hash === "layout" || hash === "start" || hash === "tools") return hash;
  if (hash.startsWith("input")) return "input";
  if (hash.startsWith("button-") || ["button", "basic", "appearance", "events", "loading", "group"].includes(hash)) return "button";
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
  const [{hash, page}, setRoute] = useState(() => {
    const {hash} = readDocsLocation(window.location);
    return {hash, page: currentPage(hash)};
  });
  const [temporalEnglish, setTemporalEnglish] = useState(() => (readDocsLocation(window.location).language ?? readPreference("language")) === "en-US");
  const language = temporalEnglish ? "en-US" : "zh-CN";
  useDocsLocale(language);
  const href = (route: string) => docsHref(route, language);
  const anchor = componentAnchor(hash);
  const temporalPage = temporalPageIds.find(id => id === page);
  const examplesPage = page.startsWith("components/");
  const exampleComponent = examplesPage ? page.slice("components/".length) : "";
  const practice = isPracticeRoute(page);
  const section = page === "start" || page === styleGuideRoute || page === i18nGuideRoute || practice || page === "components/themes" ? "start" : page === "tools" || page === referenceGuideRoute || page === mcpGuideRoute ? "tools" : "components";

  const updateRoute = useCallback(() => {
    const {hash: nextHash, language} = readDocsLocation(window.location);
    setRoute(previous => ({hash: nextHash, page: currentPage(nextHash, previous.page)}));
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

  const navigate = useCallback((url: string) => {
    window.history.pushState(null, "", url);
    updateRoute();
  }, [updateRoute]);

  useEffect(() => {
    function followDocsLink(event: globalThis.MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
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
    if (styleSection === "utilities") {
      document.getElementById("utilities")?.scrollIntoView();
    } else if (examplesPage && hash.startsWith(page + "/")) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(page.length + 1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    } else if (hash === page || hash === "components/" + page || hash === quickstartRoute || hash === toolsRoute || styleSection) {
      window.scrollTo(0, 0);
    } else if (hash.startsWith("components/" + page + "/") || temporalPage === page || /^(button-|input-)/.test(anchor)) {
      document.getElementById(anchor)?.scrollIntoView();
    }
  }, [anchor, examplesPage, hash, page, temporalPage]);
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
      const ids = links.map((link) => resolveAnchorId(link.getAttribute("href") ?? "")).filter(Boolean);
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
    const guideCategory = temporalEnglish ? "Guide" : "指南";
    const practiceTitles = {
      dashboard: temporalEnglish ? "Operations Dashboard" : "工作台看板",
      list: temporalEnglish ? "Query List" : "查询列表页",
      card: temporalEnglish ? "Resource Cards" : "资源卡片页",
      detail: temporalEnglish ? "Business Detail" : "业务详情页",
      form: temporalEnglish ? "Step Form" : "分步表单页",
      result: temporalEnglish ? "Results & Recovery" : "结果与异常页",
      alarm: temporalEnglish ? "Alarms & Incident Ops" : "告警与工单运维",
      approval: temporalEnglish ? "Approvals & Workflow" : "审批与流程流转",
      warehouse: temporalEnglish ? "Warehouse & Asset Flow" : "仓配与资产流转",
      strategy: temporalEnglish ? "Hierarchy & Strategy" : "树形分类与策略配置",
      schedule: temporalEnglish ? "Inspection Scheduling" : "巡检计划与排期",
    } as const;
    const styleTopicTitles = {
      color: temporalEnglish ? "Color utilities" : "颜色工具类",
      palette: temporalEnglish ? "Color palette" : "色板",
      typography: temporalEnglish ? "Typography styles" : "排版样式",
      elevation: temporalEnglish ? "Elevation" : "阴影层级",
      "atomic-css": temporalEnglish ? "Atomic CSS" : "原子样式",
      "atomic-usage": temporalEnglish ? "Common utility recipes" : "常用原子样式",
    } as const;
    const hasThemesInNav = groupedNavigation.some((group) => group.links.some((link) => link.route === "components/themes"));
    return [
      { path: quickstartRoute, title: temporalEnglish ? "Getting started" : "快速上手", category: guideCategory, lang: language },
      { path: styleGuideRoute, title: temporalEnglish ? "Style & Tokens" : "样式与令牌", category: guideCategory, lang: language },
      ...styleTopics.map((topic) => ({
        path: `${styleGuideRoute}/${topic}`,
        title: styleTopicTitles[topic],
        category: guideCategory,
        lang: language,
      })),
      { path: practicesRoute, title: temporalEnglish ? "Business scenarios" : "业务场景", category: guideCategory, lang: language },
      ...practicePages.map((item) => ({
        path: item.route,
        title: practiceTitles[item.id],
        category: guideCategory,
        lang: language,
      })),
      ...(!hasThemesInNav
        ? [{ path: "components/themes", title: temporalEnglish ? "Themes" : "内置主题", category: guideCategory, lang: language }]
        : []),
      { path: i18nGuideRoute, title: temporalEnglish ? "Internationalization" : "国际化", category: guideCategory, lang: language },
      { path: toolsRoute, title: temporalEnglish ? "AI and tools" : "AI 与工具", category: temporalEnglish ? "Tools" : "工具", lang: language },
      { path: referenceGuideRoute, title: temporalEnglish ? "Reference" : "参考手册", category: temporalEnglish ? "Tools" : "工具", lang: language },
      { path: mcpGuideRoute, title: "MCP", category: temporalEnglish ? "Tools" : "工具", lang: language },
      ...groupedNavigation.flatMap((group) =>
        group.links.map((link) => ({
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
        <a className="brand" data-docs-link href={href(quickstartRoute)}>
          <img src={brandLogo} alt="" className="site-logo" />
          <strong>Cedar Design Web <small>React</small></strong>
        </a>
        <DocsNavigation
          className="site-tabs"
          label={temporalEnglish ? "Main navigation" : "主导航"}
          sidebar={
            section === "components" ? (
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
                <a href="#layout" className={page === "layout" ? "active" : undefined}>
                  {temporalEnglish ? "Layout and feedback" : "布局与反馈"}
                </a>
              </div>
            ) : section === "start" ? (
              <div className="drawer-sidebar-list">
                <p className="nav-label">{temporalEnglish ? "Guide" : "指南"}</p>
                <a data-docs-link href={href(quickstartRoute)} className={page === "start" ? "active" : undefined}>
                  {temporalEnglish ? "Getting started" : "快速上手"}
                </a>
                <a data-docs-link href={href(styleGuideRoute)} className={page === styleGuideRoute ? "active" : undefined}>
                  {temporalEnglish ? "Styles and themes" : "样式与主题"}
                </a>
                <a data-docs-link href={href(i18nGuideRoute)} className={page === i18nGuideRoute ? "active" : undefined}>
                  {temporalEnglish ? "Internationalization" : "国际化"}
                </a>
                <a data-docs-link href={href(practicesRoute)} className={practice ? "active" : undefined}>
                  {temporalEnglish ? "Business scenarios" : "业务场景"}
                </a>
                <a data-docs-link href={href("components/themes")} className={page === "components/themes" ? "active" : undefined}>
                  {temporalEnglish ? "Themes" : "内置主题"}
                </a>
              </div>
            ) : (
              <div className="drawer-sidebar-list">
                <p className="nav-label">{temporalEnglish ? "Tools" : "工具"}</p>
                <a data-docs-link href={href(toolsRoute)} className={page === "tools" ? "active" : undefined}>
                  {temporalEnglish ? "AI and tools" : "AI 与工具"}
                </a>
                <a data-docs-link href={href(referenceGuideRoute)} className={page === referenceGuideRoute ? "active" : undefined}>
                  {temporalEnglish ? "Reference" : "参考手册"}
                </a>
                <a data-docs-link href={href(mcpGuideRoute)} className={page === mcpGuideRoute ? "active" : undefined}>
                  MCP
                </a>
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
            <a key={entry.route} data-docs-link href={href(entry.route)}
              aria-current={section === entry.section ? "page" : undefined}>
              {entry.label}
            </a>
          ))}
        </DocsNavigation>
        <div className="site-actions">
          <DocsSearch
            items={searchItems}
            locale={language}
            resolveHref={(item) => href(item.path)}
            onSelect={(item) => navigate(href(item.path))}
          />
          <button type="button" className="site-action site-direction" onClick={() => setRtl(value => !value)} aria-label={temporalEnglish ? "Switch reading direction" : "切换阅读方向"}>
            {rtl ? "RTL ←" : "LTR →"}
          </button>
          <a href="https://github.com/sparknest-team/cedar-design-web-react" className="site-action site-github"
            target="_blank" rel="noopener noreferrer" aria-label={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}
            title={temporalEnglish ? "Source on GitHub" : "GitHub 源码"}>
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
              const language = value === "en-US" ? "en-US" : "zh-CN";
              const { pathname, search, hash } = window.location;
              const canonicalRoute = page === "start" ? quickstartRoute : page === "tools" ? toolsRoute : componentRoute(page);
              const localized = localizeDocsPath(pathname, language, canonicalRoute);
              if (localized && localized !== pathname) {
                window.history.replaceState(window.history.state, "", localized + search + hash);
              }
              setTemporalEnglish(language === "en-US");
            }}
          />
        </div>
      </header>
      <div id="main-content" tabIndex={-1} style={{ display: "contents" }}>
      {page === styleGuideRoute ? <StyleGuide english={temporalEnglish} section={styleGuideSection(hash)} /> : page === i18nGuideRoute ? (
        <I18nGuidePage english={temporalEnglish} />
      ) : page === "start" ? (
        <QuickstartPage english={temporalEnglish} componentHome={componentHome} />
      ) : page === "tools" ? (
        <AiGuidePage english={temporalEnglish} />
      ) : page === referenceGuideRoute ? (
        <ReferenceGuidePage english={temporalEnglish} />
      ) : page === mcpGuideRoute ? (
        <McpGuidePage english={temporalEnglish} />
      ) : practice ? (
        <PracticesPage english={temporalEnglish} route={page} />
      ) : <div className="layout">
        <div className="mobile-components">
          <label>
            {temporalEnglish ? "Find a component" : "查找组件"}
            <select className="mobile-components-select" value={href(componentRoute(nestedComponentRoutes.get(page) ?? page))} onChange={event => navigate(event.target.value)}>
              {groupedNavigation.map(group => (
                <optgroup key={group.id} label={temporalEnglish ? group.en : group.label}>
                  {group.links.map(link => <option key={link.route} value={href(componentRoute(link.route))}>{temporalEnglish ? link.name : link.label}</option>)}
                </optgroup>
              ))}
              <option value="#layout">{temporalEnglish ? "Layout and feedback" : "布局与反馈"}</option>
            </select>
          </label>
        </div>
        <nav className="component-sidebar" aria-label={temporalEnglish ? "Component navigation" : "组件导航"}>
          {groupedNavigation.map(group => <Fragment key={group.id}>
            <p className="nav-label">{temporalEnglish ? group.en : group.label}</p>
            {group.links.map(link => <a key={link.route} data-docs-link href={href(componentRoute(link.route))}
              className={(nestedComponentRoutes.get(page) ?? page) === link.route ? "active" : undefined}
              aria-current={page === link.route ? "page" : undefined}>{temporalEnglish ? link.name : link.label}</a>)}
          </Fragment>)}
          <a href="#layout" className={page === "layout" ? "active" : ""}
            aria-current={page === "layout" ? "page" : undefined}>{temporalEnglish ? "Layout and feedback" : "布局与反馈"}</a>
        </nav>
        {page.startsWith("components/") ? <ComponentExamples route={page} english={temporalEnglish} /> : temporalPage ? <TemporalPage key={temporalPage} page={temporalPage} english={temporalEnglish} /> : page === "layout" ? <LayoutPage english={temporalEnglish} /> : page === "input" ? (
          <InputPage english={temporalEnglish} />
        ) : (
          <main id="button" className="ds-md-doc" lang={temporalEnglish ? "en-US" : "zh-CN"}>
            <h1 className="ds-md-heading ds-md-h1">{temporalEnglish ? "Button" : "Button 按钮"}</h1>
            <p className="lead">{temporalEnglish
              ? "Trigger an action with a button. Use a link button for navigation."
              : "按钮用来触发操作，链接按钮用来导航。"}</p>
            <ExampleChapters id="button" english={temporalEnglish} />
            <ComponentApi page="button" english={temporalEnglish} />
          </main>
        )}
        <nav ref={tocRef} className="toc" onClick={repeatOutlineJump} aria-label={temporalEnglish ? "On this page" : "本页目录"}>
          {examplesPage ? (
            <>
              <ExampleOutline id={exampleComponent} english={temporalEnglish} route={page} activeId={activeOutlineId} />
              {hasComponentApi(exampleComponent, temporalEnglish) &&
                <a href={"#" + page + "/" + exampleComponent + "-api"} className={activeOutlineId === exampleComponent + "-api" ? "active" : undefined}>API</a>}
            </>
          ) : temporalPage || page === "button" || page === "input" ? (
            <>
              <ExampleOutline id={page} english={temporalEnglish} route={temporalPage ? undefined : "components/" + page} activeId={activeOutlineId} />
              <a href={temporalPage ? "#" + temporalPage + "-api" : "#" + componentRoute(page) + "/" + page + "-api"} className={activeOutlineId === (temporalPage ? temporalPage + "-api" : page + "-api") ? "active" : undefined}>API</a>
            </>
          ) : null}
        </nav>
      </div>}
      </div>
    </>
  );
}
