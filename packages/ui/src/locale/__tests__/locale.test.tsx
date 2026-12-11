import { afterEach, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { addI18nMessages, cedarEnUS, cedarZhCN, getLocale, useLocale as selectLocale } from "../index";
import { Alert, Button, ButtonGroup, ConfigProvider, Input, InputGroup, Tag } from "../../index";
afterEach(() => { cleanup(); selectLocale("zh-CN"); });

it("reacts to global changes and current pack replacement without remounting", () => {
  render(<Alert closable>Notice</Alert>);
  const close = screen.getByRole("button", { name: "关闭" });
  act(() => { addI18nMessages({ "en-US": cedarEnUS }); selectLocale("en-US"); });
  expect(screen.getByRole("button", { name: "Close" })).toBe(close);
  expect(getLocale()).toBe("en-US");
  act(() => { addI18nMessages({ "en-US": { ...cedarEnUS, common: { ...cedarEnUS.common, close: "Dismiss" } } }, {overwrite:true}); });
  expect(screen.getByRole("button", { name: "Dismiss" })).toBe(close);
  act(() => { addI18nMessages({ "en-US": cedarEnUS }, {overwrite:true}); });
});
it("inherits the nearest locale and size, with per-tag overrides", () => {
  render(<ConfigProvider locale={cedarEnUS} size="lg">
    <ConfigProvider dir="rtl"><InputGroup><Input defaultValue="A" clearable /></InputGroup></ConfigProvider>
    <ButtonGroup><Button>Save</Button></ButtonGroup>
    <ConfigProvider locale={cedarZhCN}><Tag closable>A</Tag></ConfigProvider>
    <Tag closable size="sm" closeButtonAriaLabel="Remove">B</Tag>
  </ConfigProvider>);
  expect(screen.getByRole("button", {name:"Clear"})).toBeTruthy();
  expect(screen.getByRole("button", {name:"Save"}).className).toContain("size-lg");
  expect(screen.getByRole("textbox").closest(".c-input-group")?.className).toContain("variant-outline");
  expect(screen.getByRole("button", {name:"关闭"}).parentElement?.className).toContain("size-md");
  expect(screen.getByRole("button", {name:"Remove"}).parentElement?.className).toContain("size-sm");
});
