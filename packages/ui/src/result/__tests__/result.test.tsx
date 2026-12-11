import { ConfigProvider } from "../../config-provider";
import { createRef } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Result, resultStatuses } from "../index";
afterEach(cleanup);

it("renders all nine graphics, uses the image size and keeps decorative SVGs out of the accessibility tree", () => {
  const ref = createRef<HTMLDivElement>();
  const view = render(<Result ref={ref}/>);
  for (const status of resultStatuses) {
    view.rerender(<Result status={status} ref={ref} imageSize="96" title="Status" animation={false}/>);
    const svg = ref.current!.querySelector("svg")!;
    expect(svg.closest('[aria-hidden="true"]')).toBeTruthy();
    expect(svg.parentElement!.className).toContain("__" + status);
    expect(svg.parentElement!.className).not.toContain("--animated");
    expect(svg.parentElement!.getAttribute("style")).toContain("96px");
  }
});

it("scopes SVG references per instance, including when the illustration changes", () => {
  const view = render(<><Result status="500"/><Result status="500"/><Result status="403"/></>);
  const ids = Array.from(view.container.querySelectorAll("svg [id]"), node => node.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const svg of view.container.querySelectorAll("svg")) {
    const definitions = new Set([...svg.querySelectorAll("[id]")].map(node => node.id));
    const references: string[] = [];
    for (const node of svg.querySelectorAll("[clip-path],[style]")) {
      const reference = /url\(["']?#([^"')]+)/.exec((node.getAttribute("clip-path") ?? "") + (node.getAttribute("style") ?? ""));
      if (reference) references.push(reference[1]);
    }
    expect(references.length).toBeGreaterThan(0);
    expect(references.every(id => definitions.has(id))).toBe(true);
  }
});

it("gives custom icons their normalized size and preserves interactive slot content", () => {
  const click = vi.fn();
  render(<Result imageSize="3rem" icon={({size}) => <span role="img" aria-label={size}/>}
    title={<h2>Updated</h2>} subtitle="Complete" extra={<button onClick={click}>Continue</button>}>Receipt</Result>);
  expect(screen.getByRole("img",{name:"3rem"}).closest('[aria-hidden="true"]')).toBeNull();
  expect(screen.getByRole("heading",{name:"Updated"})).toBeTruthy();
  expect(screen.getByText("Receipt")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Continue"}));
  expect(click).toHaveBeenCalledTimes(1);
});

it("updates Result classes with the provider while keeping illustration sizing", () => {
  const tree = (prefixCls: string) => (
    <ConfigProvider prefixCls={prefixCls}>
      <Result status="success" imageSize={72} title="Saved" subtitle="Report" extra="Continue">Receipt</Result>
    </ConfigProvider>
  );
  const view = render(tree("docs"));
  const title = screen.getByText("Saved");
  expect(title.className).toBe("docs-result__title");
  view.rerender(tree("work"));
  const root = title.parentElement!;
  expect(screen.getByText("Saved")).toBe(title);
  expect(root.className).toBe("work-result work--box");
  expect([...root.children].map(node => node.className)).toEqual([
    "work-result__image-container", "work-result__title", "work-result__subtitle", "work-result__extra", "work-result__content",
  ]);
  const image = root.querySelector<HTMLElement>(".work-result__image")!;
  expect(image.className).toBe("work-result__image work-result__success work-result--animated");
  expect(image.style.getPropertyValue("--c-result-image-size")).toBe("72px");
});
