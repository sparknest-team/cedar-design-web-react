import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ComponentApi, ComponentApiOutline } from "../ComponentApi";
import { ComponentExamples, ExampleOutline } from "../ComponentExamples";
import StyleGuide from "../StyleGuide";
import { StyleTopicPage } from "../StyleTopicPage";

afterEach(cleanup);

it("renders chapter and example outline items with active state", () => {
  render(<ExampleOutline id="button" english={false} route="components/button" activeId="button-basic" />);
  expect(screen.getByText("本页目录")).toBeTruthy();
  const chapter = screen.getByRole("link", { name: "基础示例" });
  const sub = screen.getByRole("link", { name: "八种主题色" });
  expect(chapter.getAttribute("href")).toBe("#components/button/button-chapter-1");
  expect(sub.getAttribute("href")).toBe("#components/button/button-basic");
  expect(sub.className).toContain("toc-sub");
  expect(sub.className).toContain("active");
});

it("renders example headings and descriptions outside .example-card matching Vue layout", () => {
  const { container } = render(<ComponentExamples route="components/input-tag" english={false} />);
  const heading = screen.getByRole("heading", { level: 3, name: "基础用法" });
  expect(heading.closest(".example-card")).toBeNull();
  const entry = heading.closest(".example-entry");
  expect(entry).not.toBeNull();
  expect(entry?.querySelector(".example-card")).not.toBeNull();
  expect(container.querySelector(".example-card h3")).toBeNull();
});

it("renders nested API subheadings, Types, topic chapters, and CSS Variables in TOC matching Vue", () => {
  render(
    <>
      <nav aria-label="本页目录">
        <ComponentApiOutline
          page="layout"
          english={false}
          route="components/layout"
          activeId="layout-layoutsider-props"
        />
      </nav>
      <ComponentApi page="layout" english={false} />
    </>,
  );

  const tocLinks = screen.getByRole("navigation", { name: "本页目录" }).querySelectorAll("a");
  const titles = Array.from(tocLinks, link => link.textContent);
  expect(titles).toEqual([
    "API",
    "Layout Props",
    "LayoutHeader Props",
    "LayoutContent Props",
    "LayoutFooter Props",
    "LayoutSider Props",
    "LayoutSider Events",
    "LayoutSider Slots",
    "LayoutSider Methods",
    "Types",
    "可伸缩侧栏的宽度归属",
    "CSS Variables",
  ]);

  const siderPropsLink = screen.getByRole("link", { name: "LayoutSider Props" });
  expect(siderPropsLink.className).toBe("toc-sub active");
  expect(document.getElementById("layout-api")?.textContent).toBe("API");
  expect(document.getElementById("layout-layoutsider-props")?.textContent).toBe("LayoutSider Props");
  expect(document.getElementById("layout-types")?.textContent).toBe("Types");
  expect(document.getElementById("layout-css-variables")?.textContent).toBe("CSS Variables");
  expect(screen.getAllByText("--c-layout-border-color").length).toBeGreaterThanOrEqual(1);
});

it("renders ::: tip, warning, and danger containers with .ds-container variants", () => {
  const markdown = [
    "## Guide Alerts",
    "",
    "::: tip Custom Tip",
    "Use `ThemeProvider` for scoped overrides.",
    ":::",
    "",
    "::: warning Migration Note",
    "Avoid `babel-plugin-import`.",
    ":::",
    "",
    "::: danger Internal Boundary",
    "Never override `--c-internal-*` tokens.",
    ":::",
  ].join("\n");
  const { container } = render(<ComponentApi page="alerts-check" english={true} reference={markdown} />);
  expect(container.querySelectorAll(".ds-container")).toHaveLength(3);
  expect(container.querySelector(".ds-container--warning")?.textContent).toContain("Migration Note");
  expect(container.querySelector(".ds-container--danger")?.textContent).toContain("Internal Boundary");
});

it("renders multi-demo interactive style topic pages matching Cedar Vue 1:1", () => {
  const { container: typoContainer } = render(<StyleTopicPage english={false} topic="typography" />);
  expect(screen.getByRole("heading", { level: 1, name: "字体排版 Typography" })).toBeTruthy();
  expect(typoContainer.querySelectorAll(".example-card")).toHaveLength(6);
  expect(screen.getByText("c-text-body-2-regular")).toBeTruthy();
  expect(screen.getByText("font-size-display-2")).toBeTruthy();
  expect(screen.getByText("font-number-bold")).toBeTruthy();
  expect(screen.getByText("font-weight-semibold")).toBeTruthy();
  expect(screen.getByText("c-text-center")).toBeTruthy();
  expect(screen.getByText("line-height-1")).toBeTruthy();
  cleanup();

  const { container: colorContainer } = render(<StyleTopicPage english={false} topic="color" />);
  expect(screen.getByRole("heading", { level: 1, name: "颜色 Color" })).toBeTruthy();
  expect(colorContainer.querySelectorAll(".example-card")).toHaveLength(4);
  expect(screen.getByText("var(--c-sys-color-fill-subtle)")).toBeTruthy();
  expect(screen.getByText("var(--c-sys-color-border-emphasis)")).toBeTruthy();
  expect(screen.getByText("var(--c-sys-color-content-secondary)")).toBeTruthy();
  expect(screen.getByText("var(--c-sys-color-surface-overlay)")).toBeTruthy();
  cleanup();

  const { container: elevContainer } = render(<StyleTopicPage english={false} topic="elevation" />);
  expect(screen.getByRole("heading", { level: 1, name: "海拔 Elevation" })).toBeTruthy();
  expect(elevContainer.querySelectorAll(".example-card")).toHaveLength(2);
  expect(screen.getByText("c-elevation--12")).toBeTruthy();
  cleanup();

  const { container: utilContainer } = render(<StyleGuide english={false} section="utilities" />);
  expect(screen.getByRole("heading", { level: 1, name: "Utilities 工具类总览" })).toBeTruthy();
  expect(utilContainer.querySelectorAll(".example-card")).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 3, name: "分册" })).toBeTruthy();
  cleanup();

  const { container: atomicEnContainer } = render(<StyleTopicPage english={true} topic="atomic-css" />);
  expect(screen.getByRole("heading", { level: 1, name: "Atomic CSS" })).toBeTruthy();
  expect(atomicEnContainer.querySelectorAll(".example-card")).toHaveLength(7);
  expect(/[\u4e00-\u9fff]/.test(atomicEnContainer.textContent ?? "")).toBe(false);
});
