import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Scheduler } from "../Scheduler";
import type { SchedulerDependency } from "../core";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("draws all four dependency types at their physical time endpoints and excludes clipped events", async () => {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function(this: Element) {
    const id = this.getAttribute("data-scheduler-event-id");
    if (id === "a") return new DOMRect(20, 30, 30, 20);
    if (id === "b") return new DOMRect(90, 60, 50, 20);
    if (id === "c") return new DOMRect(500, 80, 20, 20);
    return new DOMRect(10, 10, 160, 140);
  });
  const dependencies: SchedulerDependency[] = (["finish-to-start", "start-to-finish", "start-to-start", "finish-to-finish"] as const)
    .map(type => ({id:type,fromId:"a",toId:"b",type}));
  dependencies.push({id:"outside",fromId:"b",toId:"c"});
  const props = { defaultDate:"2026-06-09", defaultMode:"resource-timeline", resources:[{id:"r",label:"Room"}],
    defaultValue:["a","b","c"].map(id=>({id,title:id.toUpperCase(),start:"2026-06-09T09:00",end:"2026-06-09T10:00",resourceIds:["r"]})), dependencies } as const;
  const view = render(<Scheduler {...props} />);
  const svg = await view.findByRole("img", {name:"A → B; A → B; A → B; A → B"});
  const geometry = () => [...svg.querySelectorAll("path[marker-end]")].map(path=>path.getAttribute("d"));
  expect(geometry()).toEqual(["M 40 30 H 60 V 60 H 80","M 10 30 H 70 V 60 H 130","M 10 30 H 45 V 60 H 80","M 40 30 H 85 V 60 H 130"]);
  const timeline = view.container.querySelector<HTMLElement>(".c-scheduler__timeline")!;
  timeline.style.direction="rtl";
  await waitFor(()=>expect(geometry()[0]).toBe("M 10 30 H 70 V 60 H 130"));
  view.rerender(<Scheduler {...props} dependencies={[]} />);
  expect(view.queryByRole("img")).toBeNull();
});
