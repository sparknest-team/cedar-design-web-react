import { MobilePreview } from "@sparknest/ui-doc-preview-react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const preference = "docs-panel";

function showPanel() {
  return render(
    <MobilePreview src="/components/button/" locale="en-US" preferenceKey={preference}>
      <a href="#examples">Examples</a>
    </MobilePreview>,
  );
}

it("restores the outline preference and loads the iframe only when requested", () => {
  const media = Object.assign(new EventTarget(), { matches: false });
  const unsubscribe = vi.spyOn(media, "removeEventListener");
  vi.stubGlobal("matchMedia", vi.fn(() => media));
  localStorage.setItem(preference, "outline");
  const view = showPanel();
  expect(screen.queryByRole("button", { name: "Mobile preview" })).toBeNull();

  act(() => {
    media.matches = true;
    media.dispatchEvent(new Event("change"));
  });
  expect(screen.getByRole("link", { name: "Examples" })).toBeTruthy();
  expect(screen.queryByTitle("Mobile preview")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Mobile preview" }));
  const frame = screen.getByTitle("Mobile preview");
  expect(frame.getAttribute("src")).toBe("/components/button/");
  expect(localStorage.getItem(preference)).toBe("preview");
  fireEvent.click(screen.getByRole("button", { name: "On this page" }));
  expect(screen.getByTitle("Mobile preview")).toBe(frame);
  expect(frame.hidden).toBe(true);
  expect(localStorage.getItem(preference)).toBe("outline");

  act(() => {
    media.matches = false;
    media.dispatchEvent(new Event("change"));
  });
  expect(screen.queryByRole("button", { name: "Mobile preview" })).toBeNull();
  view.unmount();
  expect(unsubscribe).toHaveBeenCalledWith("change", expect.any(Function));
});

it("never starts another preview inside an embedded document", () => {
  vi.spyOn(window, "parent", "get").mockReturnValue({} as Window);
  const matchMedia = vi.fn();
  vi.stubGlobal("matchMedia", matchMedia);
  showPanel();
  expect(screen.queryByTitle("Mobile preview")).toBeNull();
  expect(matchMedia).not.toHaveBeenCalled();
});
