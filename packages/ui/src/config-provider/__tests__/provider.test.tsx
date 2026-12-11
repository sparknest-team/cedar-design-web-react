import { StrictMode } from "react";
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { ConfigProvider } from "../index";
import { Button } from "../../button";

import { Trigger } from "../../trigger";

afterEach(cleanup);

it("updates sibling defaults, restores the previous provider, and isolates separate roots", () => {
  const tree = (second: boolean, size: "sm" | "lg") => <StrictMode><ConfigProvider>
    <ConfigProvider global size={size}/>
    {second && <ConfigProvider global size="xs"/>}
    <Button>Sibling</Button>
    <ConfigProvider size="md"><Button>Local</Button></ConfigProvider>
  </ConfigProvider></StrictMode>;
  const view = render(tree(true, "sm"));
  render(<ConfigProvider><Button>Independent</Button></ConfigProvider>);
  const sibling = screen.getByRole("button", {name:"Sibling"});
  expect(sibling.className).toContain("size-xs");
  view.rerender(tree(true, "lg"));
  expect(sibling.className).toContain("size-xs");
  view.rerender(tree(false, "lg"));
  expect(sibling.className).toContain("size-lg");
  expect(screen.getByRole("button", {name:"Local"}).className).toContain("size-md");
  expect(screen.getByRole("button", {name:"Independent"}).className).toContain("size-md");
});

it("resolves a portalled popup direction from its external anchor and the provider fallback", async () => {
  const host = document.createElement("div");
  const anchor = host.appendChild(document.createElement("button"));
  document.body.append(host);
  try {
    const tree = (dir?: "rtl" | "ltr") => <ConfigProvider dir="rtl">
      <Trigger reference={anchor} dir={dir} defaultOpen popupClass="probe-popup" content="Details" />
    </ConfigProvider>;
    const view = render(tree());
    const panel = document.querySelector<HTMLElement>(".probe-popup")!;
    expect(panel.dir).toBe("rtl");
    host.dir = "ltr";
    await waitFor(() => expect(panel.dir).toBe("ltr"));
    view.rerender(tree("rtl"));
    expect(panel.dir).toBe("rtl");
    host.removeAttribute("dir");
    view.rerender(tree());
    expect(panel.dir).toBe("rtl");
  } finally { host.remove(); }
});
