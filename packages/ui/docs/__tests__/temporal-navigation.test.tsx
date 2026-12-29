import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Docs from "../App";
import { localizedComponentPages, readDocsLocation } from "../doc-routes";

const englishDocMarkdowns = import.meta.glob<string>("../**/*.en-US.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

vi.mock("@sparknest/ui-doc-preview-react", () => ({
  DemoSource: () => null,
  DocsNavigation: ({ label, children }: { label: string; children: React.ReactNode }) => (
    <nav aria-label={label}>{children}</nav>
  ),
  DocsSearch: () => null,
}));
vi.mock("../ComponentExamples", () => ({
  componentLinks: [
    { route: "components/alert", name: "Alert" },
    { route: "components/form", name: "Form" },
    { route: "components/locale", name: "Locale" },
    { route: "components/themes", name: "Themes" },
  ],
  ComponentExamples: ({ route, english }: { route: string; english: boolean }) => {
    const page = route.split("/")[1];
    return (
      <main id={page} lang={english ? "en-US" : "zh-CN"}>
        <section id={page + "-api"} />
      </main>
    );
  },
  ExampleOutline: () => null,
  LocalizedExample: () => null,
  ExampleChapters: ({ id }: { id: string }) => <section id={id + "-picker"}>Picker examples</section>,
}));
vi.mock("../ComponentApi", () => ({
  ComponentApi: () => null,
  ComponentApiOutline: () => null,
  hasComponentApi: () => false,
}));
vi.mock("../InputPage", () => ({ default: () => null }));

const previousScroll = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  sessionStorage.clear();
  document.documentElement.lang = "";
  if (previousScroll) Object.defineProperty(Element.prototype, "scrollIntoView", previousScroll);
  else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
});

it.each([
  ["/zh-CN/", "zh-CN", "同一套设计语言，从桌面到移动。", "快速上手", "/zh-CN/guide/quickstart/"],
  ["/en-US/", "en-US", "One design language. Desktop to mobile.", "Get Started", "/en-US/guide/quickstart/"],
  ["/preview/en-US/index.html", "en-US", "One design language. Desktop to mobile.", "Get Started", "/preview/en-US/guide/quickstart/"],
])("renders the single-column Landing page at %s and links the primary CTA to Quickstart", (url, language, tagline, ctaLabel, ctaHref) => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    const { container } = render(<Docs />);
    expect(screen.getByRole("main").id).toBe("landing");
    expect(screen.getByRole("main").getAttribute("lang")).toBe(language);
    expect(container.querySelector(".layout--no-sidebar")).not.toBeNull();
    expect(container.querySelector(".component-sidebar")).toBeNull();
    expect(screen.getByRole("heading", { level: 1, name: "Cedar Design Web" })).toBeTruthy();
    expect(screen.getByText(tagline)).toBeTruthy();
    expect(screen.getAllByRole("link", { name: ctaLabel })[0].getAttribute("href")).toBe(ctaHref);
    expect(language === "en-US" && /[\u4e00-\u9fff]/.test(screen.getByRole("main").textContent ?? "")).toBe(false);
    expect(scroll).toHaveBeenCalledWith(0, 0);
  } finally {
    scroll.mockRestore();
  }
});

it("keeps #button opening Button and links the header brand back to the localized Landing page", () => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/button/");
    render(<Docs />);
    const brand = document.querySelector<HTMLAnchorElement>(".site-header .brand")!;
    expect(brand.getAttribute("href")).toBe("/preview/en-US/");
    fireEvent.click(brand);
    expect(window.location.pathname).toBe("/preview/en-US/");
    expect(screen.getByRole("main").id).toBe("landing");

    act(() => {
      window.history.pushState(null, "", "#button");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("main").id).toBe("button");
  } finally {
    scroll.mockRestore();
  }
});

it.each([
  ["#components/date-picker/", "date"],
  ["#components/date-range/picker", "date-range"],
  ["#components/timepicker", "time"],
  ["#components/time-range-picker", "time-range"],
  ["#daterangepicker", "date-range"],
])("opens and scrolls %s to the standalone picker examples", (hash, page) => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) {
      scrolled.push(this.id);
    },
  });
  window.history.replaceState(null, "", hash);
  render(<Docs />);
  expect(screen.getByRole("main").id).toBe(page);
  expect(document.querySelector('.component-sidebar a[aria-current="page"]')?.getAttribute("href")).toBe(
    "/zh-CN/components/" + page + "/",
  );
  expect(scrolled).toContain(page + "-picker");
});

it("opens the style utilities overview under Getting started from a saved #guide/style URL", () => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "#guide/style");
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "Utilities 工具类总览" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "开始使用" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "组件" }).getAttribute("aria-current")).toBeNull();
    expect(scroll).toHaveBeenCalledWith(0, 0);
  } finally {
    scroll.mockRestore();
  }
});

it.each([
  ["/en-US/components/date/#datepicker", "date", "en-US", "Date"],
  ["/zh-CN/components/date-range/#daterangepicker", "date-range", "zh-CN", "DateRange 日期范围"],
  ["/preview/en-US/components/time-range/index.html#timerangepicker-range-panel", "time-range", "en-US", "TimeRange"],
])("opens %s with its locale and picker anchor", (url, page, language, title) => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) {
      scrolled.push(this.id);
    },
  });
  window.history.replaceState(null, "", url);
  render(<Docs />);

  expect(screen.getByRole("main").id).toBe(page);
  expect(screen.getByRole("heading", { level: 1, name: title })).toBeTruthy();
  expect(document.documentElement.lang).toBe(language);
  expect(scrolled).toContain(page + "-picker");
});

it("preserves the deployment prefix and existing hash navigation on localized pages", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/date-range/");
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe("date-range");
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/components/date-range/");
    expect(document.documentElement.lang).toBe("zh-CN");

    act(() => {
      window.history.pushState(null, "", "#components/time");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("main").id).toBe("time");
    expect(screen.getByRole("heading", { level: 1, name: "Time 时间" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it("opens a catalog component with the requested locale and section", async () => {
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) {
      scrolled.push(this.id);
    },
  });
  window.history.replaceState(null, "", "/preview/en-US/components/form/#formitem-props");
  render(<Docs />);

  expect(screen.getByRole("main").id).toBe("form");
  expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");
  await waitFor(() => expect(scrolled).toContain("form-api"));
});

it.each([["locale", "Locale"]])("opens the registered %s examples in the localized catalog", (route, name) => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/" + route + "/");
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe(route);
    expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");
    expect(screen.getByRole("link", { name }).getAttribute("aria-current")).toBe("page");
  } finally {
    scroll.mockRestore();
  }
});

it("does not emit a new localized route for the deferred map", () => {
  expect(localizedComponentPages).not.toContain("map");
  expect(readDocsLocation({ pathname: "/en-US/components/map/", hash: "" })).toEqual({ hash: "" });
});

it.each([
  ["/zh-CN/guide/design-tokens/", "Design Token 与 CSS 变量", "开始使用", "zh-CN"],
  ["/en-US/guide/design-tokens/", "Design Tokens and CSS Variables", "Getting started", "en-US"],
  ["/zh-CN/guide/style/utilities/", "Utilities 工具类总览", "开始使用", "zh-CN"],
  ["/en-US/guide/style/utilities/", "Style Utilities", "Getting started", "en-US"],
  ["/en-US/guide/style/", "Style Utilities", "Getting started", "en-US"],
])("opens dedicated Design Tokens and Utilities Overview pages from %s", (url, heading, navLabel, language) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: navLabel }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("main").getAttribute("lang")).toBe(language);
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it("keeps the localized utilities link and #utilities anchor when switching languages", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) {
      scrolled.push(this.id);
    },
  });
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/style/utilities/?preview=1#utilities");
    render(<Docs />);
    expect(scrolled).toContain("utilities");
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/style/utilities/");
    expect(window.location.search).toBe("?preview=1");
    expect(window.location.hash).toBe("#utilities");
    expect(screen.getByRole("heading", { level: 1, name: "Utilities 工具类总览" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/zh-CN/guide/style/color/", "颜色 Color", "开始使用"],
  ["/en-US/guide/style/color/", "Style Color", "Getting started"],
  ["/preview/zh-CN/guide/style/typography/", "字体排版 Typography", "开始使用"],
  ["/en-US/guide/style/typography/", "Style Typography", "Getting started"],
  ["/zh-CN/guide/style/palette/", "色板 Palette", "开始使用"],
  ["/en-US/guide/style/palette/", "Style Palette", "Getting started"],
  ["/preview/zh-CN/guide/style/elevation/", "海拔 Elevation", "开始使用"],
  ["/en-US/guide/style/elevation/", "Style Elevation", "Getting started"],
  ["/zh-CN/guide/style/atomic-css/", "原子化 CSS", "开始使用"],
  ["/en-US/guide/style/atomic-css/", "Atomic CSS", "Getting started"],
  ["/preview/zh-CN/guide/style/atomic-usage/", "常用写法", "开始使用"],
  ["/en-US/guide/style/atomic-usage/", "Style Atomic Usage", "Getting started"],
  ["/zh-CN/guide/style/alignment/", "容器与表单对齐", "开始使用"],
  ["/en-US/guide/style/alignment/", "Container and form alignment", "Getting started"],
])("opens a style topic from %s under Getting started", (url, heading, navigation) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: navigation }).getAttribute("aria-current")).toBe("page");
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/zh-CN/guide/platform/", "平台选择与兼容性", "zh-CN"],
  ["/en-US/guide/platform/", "Platforms and compatibility", "en-US"],
  ["/zh-CN/guide/import-on-demand/", "按需引入", "zh-CN"],
  ["/en-US/guide/import-on-demand/", "Import on demand", "en-US"],
  ["/zh-CN/guide/configuration/", "默认值与全局配置", "zh-CN"],
  ["/en-US/guide/configuration/", "Defaults and global configuration", "en-US"],
  ["/zh-CN/guide/controlled-uncontrolled/", "受控、非受控与清空值：从操作结果理解", "zh-CN"],
  ["/en-US/guide/controlled-uncontrolled/", "Controlled state, defaults and clear values", "en-US"],
  ["/zh-CN/guide/empty-values/", "空值识别、清空输出与阅读空文案", "zh-CN"],
  ["/en-US/guide/empty-values/", "Empty recognition, clear output and reading placeholders", "en-US"],
  ["/zh-CN/changelog/", "变更记录", "zh-CN"],
  ["/en-US/changelog/", "Changelog", "en-US"],
  ["/zh-CN/showcase/", "特色与场景", "zh-CN"],
  ["/en-US/showcase/", "Features and scenarios", "en-US"],
  ["/zh-CN/showcase/strengths/", "体系特色", "zh-CN"],
  ["/en-US/showcase/strengths/", "System features", "en-US"],
  ["/zh-CN/showcase/cross-platform/", "桌面与移动", "zh-CN"],
  ["/en-US/showcase/components/", "Component comparisons", "en-US"],
])("opens localized guide, showcase, and changelog route %s", (url, heading, language) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("main").getAttribute("lang")).toBe(language);
    expect(
      language === "en-US" &&
        url.includes("/showcase/") &&
        /[\u4e00-\u9fff]/.test(screen.getByRole("main").textContent ?? ""),
    ).toBe(false);
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it("contains zero Chinese characters across all English docs markdown guides", () => {
  const entries = Object.entries(englishDocMarkdowns);
  expect(entries.length).toBeGreaterThan(15);
  for (const [filePath, content] of entries) {
    const sanitized = filePath.endsWith("/llms.en-US.md") ? content.replace(/\|\s*中文\s*\|/g, "| Chinese |") : content;
    expect(sanitized, `Unexpected Chinese character in ${filePath}`).not.toMatch(/[\u4e00-\u9fff]/);
  }
});

it.each([
  ["#start", "快速开始", "开始使用", "zh-CN"],
  ["/zh-CN/guide/quickstart/", "快速开始", "开始使用", "zh-CN"],
  ["/preview/en-US/guide/quickstart/index.html", "Quick start", "Getting started", "en-US"],
])("opens the quickstart from %s", (url, heading, navLabel, language) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: navLabel }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("main").getAttribute("lang")).toBe(language);
    expect(top).toHaveBeenCalledWith(0, 0);
  } finally {
    top.mockRestore();
  }
});

it("keeps the localized quickstart path when switching languages and follows the dedicated design-tokens path", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/quickstart/?preview=1");
    render(<Docs />);
    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/quickstart/");
    expect(window.location.search).toBe("?preview=1");
    expect(screen.getByRole("heading", { level: 1, name: "快速开始" })).toBeTruthy();

    const link = screen.getByRole("link", { name: "设计变量" });
    expect(link.getAttribute("href")).toBe("/preview/zh-CN/guide/design-tokens/");
    fireEvent.click(link);
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/design-tokens/");
    expect(screen.getByRole("heading", { level: 1, name: "Design Token 与 CSS 变量" })).toBeTruthy();
  } finally {
    top.mockRestore();
  }
});

it("opens the localized internationalization guide and preserves the locale when navigating from Quickstart", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/i18n/index.html");
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "Internationalization" })).toBeTruthy();
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }).querySelector('[aria-current="page"]')?.textContent,
    ).toBe("Getting started");
    expect(screen.getByRole("main").getAttribute("lang")).toBe("en-US");

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/i18n/index.html");

    act(() => {
      window.history.pushState(null, "", "#start");
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("heading", { level: 1, name: "快速开始" })).toBeTruthy();

    const guideLink = screen.getByRole("link", { name: "国际化" });
    act(() => {
      window.history.pushState(null, "", guideLink.getAttribute("href"));
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("heading", { level: 1, name: "国际化" })).toBeTruthy();
    expect(document.documentElement.lang).toBe("zh-CN");
  } finally {
    top.mockRestore();
  }
});

it("links to the localized document pages under the deployment prefix", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/components/date-range/index.html");
    render(<Docs />);
    const header = screen.getByRole("navigation", { name: "Main navigation" });
    expect(header.querySelector('a[href="/preview/en-US/guide/quickstart/"]')?.textContent).toBe("Getting started");
    expect(header.querySelector('a[href="/preview/en-US/components/button/"]')?.textContent).toBe("Components");
    expect(header.querySelector('a[href="/preview/en-US/guide/ai/"]')?.textContent).toBe("AI and tools");
    expect(screen.getByRole("link", { name: "TimeRange" }).getAttribute("href")).toBe(
      "/preview/en-US/components/time-range/",
    );
    const mobile = screen.getByRole("combobox", { name: "Find a component" }) as HTMLSelectElement;
    expect(mobile.value).toBe("/preview/en-US/components/date-range/");
    expect(Array.from(mobile.options).some(option => option.value === "/preview/en-US/components/time-range/")).toBe(
      true,
    );

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(header.querySelector('a[href="/preview/zh-CN/guide/ai/"]')?.textContent).toBe("AI 与工具");
    expect(mobile.value).toBe("/preview/zh-CN/components/date-range/");
    fireEvent.change(mobile, { target: { value: "/preview/zh-CN/components/time-range/" } });
    expect(window.location.pathname).toBe("/preview/zh-CN/components/time-range/");
    expect(screen.getByRole("main").id).toBe("time-range");
  } finally {
    top.mockRestore();
  }
});

it.each([
  ["/preview/en-US/guide/ai/", "AI and tools", "en-US", ""],
  ["/preview/zh-CN/themes/#api", "开始使用", "zh-CN", "themes"],
])("opens %s in the matching navigation section", async (url, label, language, mainId) => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const scrolled: string[] = [];
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value(this: Element) {
      scrolled.push(this.id);
    },
  });
  try {
    window.history.replaceState(null, "", url);
    render(<Docs />);
    expect(screen.getByRole("main").id).toBe(mainId);
    expect(document.documentElement.lang).toBe(language);
    expect(screen.getByRole("link", { name: label }).getAttribute("aria-current")).toBe("page");
    await waitFor(() => expect(scrolled.includes("themes-api")).toBe(mainId === "themes"));
  } finally {
    top.mockRestore();
  }
});

it("links the AI guide across MCP setup, skills, tools reference, and localized LLM documentation", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/en-US/guide/ai/");
    render(<Docs />);
    expect(screen.getByRole("heading", { level: 1, name: "AI quick start" })).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Connect to Cedar React MCP" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/mcp/");
    const config = JSON.parse(screen.getByRole("main").querySelector("pre code")!.textContent!);
    expect(config.mcpServers["cedar-react"]).toEqual({
      url: "https://cedar.show/react/mcp",
    });

    fireEvent.click(screen.getByRole("link", { name: "Skills and team rules" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/skills/");
    expect(screen.getByRole("heading", { level: 1, name: "Skills and team rules" })).toBeTruthy();

    fireEvent.click(screen.getByRole("link", { name: "Tools and content reference" }));
    expect(window.location.pathname).toBe("/preview/en-US/guide/tools/");
    expect(screen.getByRole("heading", { level: 1, name: "Tools and content reference" })).toBeTruthy();

    const sidebar = screen.getByRole("navigation", { name: "AI and tools navigation" });
    fireEvent.click(sidebar.querySelector('a[href="/preview/en-US/guide/llms/"]')!);
    expect(window.location.pathname).toBe("/preview/en-US/guide/llms/");
    expect(screen.getByRole("heading", { level: 1, name: "LLM documentation" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "https://cedar.show/react/llms.txt" }).getAttribute("href")).toBe(
      "https://cedar.show/react/llms.txt",
    );
    expect(screen.getByRole("link", { name: "Open the text index" }).getAttribute("href")).toBe(
      "/preview/llms.en-US.txt",
    );
    expect(screen.getByRole("link", { name: "Open full documentation" }).getAttribute("href")).toBe(
      "/preview/llms-full.en-US.txt",
    );
    expect(screen.getByRole("link", { name: "Open the index for this version" }).getAttribute("href")).toMatch(
      /^\/preview\/reference\/[^/]+\/en-US\/index\.md$/,
    );

    fireEvent.click(screen.getByLabelText("Language"));
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(window.location.pathname).toBe("/preview/zh-CN/guide/llms/");
    expect(screen.getByRole("heading", { level: 1, name: "LLM 文档" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "打开文本索引" }).getAttribute("href")).toBe("/preview/llms.zh-CN.txt");
    expect(screen.getByRole("link", { name: "打开完整文档" }).getAttribute("href")).toBe(
      "/preview/llms-full.zh-CN.txt",
    );
  } finally {
    top.mockRestore();
  }
});

it("renders all 7 Getting started sidebar groups across guides, tokens, utilities, showcase, practices, and changelog", () => {
  const top = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  try {
    window.history.replaceState(null, "", "/preview/zh-CN/guide/quickstart/");
    render(<Docs />);
    const sidebar = () => screen.getByRole("navigation", { name: "开始使用导航" });
    expect(sidebar().querySelector('a[aria-current="page"]')?.textContent).toBe("安装与快速开始");

    for (const [subpath, expectedLabel] of [
      ["guide/configuration/", "默认值与全局配置"],
      ["guide/controlled-uncontrolled/", "受控与非受控"],
      ["guide/empty-values/", "空值与阅读空文案"],
      ["guide/style/alignment/", "容器与表单对齐"],
      ["guide/design-tokens/", "设计变量"],
      ["themes/", "主题定制"],
      ["guide/style/utilities/", "工具类总览"],
      ["showcase/", "全部能力与场景"],
      ["practices/dashboard/", "工作台看板"],
      ["changelog/", "变更记录"],
    ] as const) {
      fireEvent.click(sidebar().querySelector(`a[href="/preview/zh-CN/${subpath}"]`)!);
      expect(window.location.pathname).toBe(`/preview/zh-CN/${subpath}`);
      expect(sidebar().querySelector('a[aria-current="page"]')?.textContent).toBe(expectedLabel);
    }
  } finally {
    top.mockRestore();
  }
});
