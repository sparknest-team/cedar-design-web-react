import {expect, it, vi} from "vitest";
import scrollIntoView from "scroll-into-view-if-needed";
import {scrollField} from "../scroll";

vi.mock("scroll-into-view-if-needed", () => ({default: vi.fn()}));

it("consumes an offset action batch once and stops when the request loses its target", () => {
  let active = true;
  scrollField(document.createElement("div"), 24, () => active);
  const behavior = vi.mocked(scrollIntoView).mock.calls[0][1]?.behavior;
  if (typeof behavior !== "function") throw new Error("Expected offset scroll actions");
  const first = document.createElement("div"), second = document.createElement("div");
  first.scrollTo = vi.fn(() => { active = false; });
  second.scrollTo = vi.fn();
  const actions = [first, second].map(el => ({el, top: 100, left: 8}));
  behavior(actions);
  active = true;
  behavior(actions);
  expect(first.scrollTo).toHaveBeenCalledExactlyOnceWith({top: 76, left: 8, behavior: "smooth"});
  expect(second.scrollTo).not.toHaveBeenCalled();
});
