import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Anchor from "..";
vi.mock("compute-scroll-into-view", () => ({
  compute: (el: HTMLElement) => [{ el: el.parentElement!, top: 200 }],
}));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
it.each(["wheel", "touchstart"])(
  "cancels animated writes on user %s input",
  (type) => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) =>
      frames.push(cb),
    );
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
    const view = render(
      <>
        <div id="scroll-root">
          <div id="first" />
          <div id="second" />
        </div>
        <Anchor scrollContainer="#scroll-root" changeHash={false}>
          <Anchor.Link href="#first" title="First" />
          <Anchor.Link href="#second" title="Second" />
        </Anchor>
      </>,
    );
    fireEvent.click(screen.getByRole("link", { name: "Second" }));
    const tween = frames.at(-1)!;
    const root = view.container.querySelector("#scroll-root")!;
    fireEvent(root, new Event(type));
    tween(performance.now() + 400);
    expect(root.scrollTop).toBe(0);
  },
);
