import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import enUS, { cedarEnUS } from "@cedar-design/ui-react/locale/en-US";
import faIR, { cedarFaIR } from "@cedar-design/ui-react/locale/fa-IR";
import jaJP, { cedarJaJP } from "@cedar-design/ui-react/locale/ja-JP";
import zhCN, { cedarZhCN } from "@cedar-design/ui-react/locale/zh-CN";
import zhHK, { cedarZhHK } from "@cedar-design/ui-react/locale/zh-HK";
import zhTW, { cedarZhTW } from "@cedar-design/ui-react/locale/zh-TW";
import Alert from "../../alert";
import ConfigProvider from "../../config-provider";
import Empty from "../../empty";
import Scheduler from "../../scheduler";
import { addI18nMessages, getLocale, useLocale as selectLocale } from "../runtime";

afterEach(() => {
  cleanup();
  selectLocale("zh-CN");
});

it("renders standalone component default zh-CN slices without importing locale/index", () => {
  render(
    <>
      <Empty />
      <Alert closable>系统通知</Alert>
      <Scheduler defaultDate="2026-06-01" />
    </>,
  );

  expect(getLocale()).toBe("zh-CN");
  expect(screen.getByText("暂无数据")).toBeTruthy();
  expect(screen.getByRole("button", { name: "关闭" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "任务日程" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "新建日程" })).toBeTruthy();
});

it("supports independent locale subpaths with ConfigProvider including Scheduler locale switching", () => {
  expect(enUS).toBe(cedarEnUS);
  expect(zhCN).toBe(cedarZhCN);
  expect(zhTW).toBe(cedarZhTW);
  expect(zhHK).toBe(cedarZhHK);
  expect(jaJP).toBe(cedarJaJP);
  expect(faIR).toBe(cedarFaIR);

  const view = render(
    <ConfigProvider locale={enUS}>
      <Empty />
      <Alert closable>System notice</Alert>
      <Scheduler defaultDate="2026-06-01" />
    </ConfigProvider>,
  );

  expect(screen.getByText("No Data")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "Task schedule" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "New event" })).toBeTruthy();
  expect(screen.getByText("No events")).toBeTruthy();

  view.rerender(
    <ConfigProvider locale={jaJP}>
      <Empty />
      <Alert closable>通知</Alert>
      <Scheduler defaultDate="2026-06-01" />
    </ConfigProvider>,
  );
  expect(screen.getByText("データがありません")).toBeTruthy();
  expect(screen.getByRole("button", { name: "閉じる" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "タスクスケジュール" })).toBeTruthy();

  view.rerender(
    <ConfigProvider locale={faIR} dir="rtl">
      <Empty />
      <Alert closable>اعلان</Alert>
      <Scheduler defaultDate="2026-06-01" />
    </ConfigProvider>,
  );
  expect(screen.getByText("داده‌ای وجود ندارد")).toBeTruthy();
  expect(screen.getByRole("button", { name: "بستن" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "برنامه زمان‌بندی" })).toBeTruthy();

  view.rerender(
    <ConfigProvider locale={zhCN}>
      <Empty />
      <Alert closable>系统通知</Alert>
      <Scheduler defaultDate="2026-06-01" />
    </ConfigProvider>,
  );

  expect(screen.getByText("暂无数据")).toBeTruthy();
  expect(screen.getByRole("button", { name: "关闭" })).toBeTruthy();
  expect(screen.getByRole("region", { name: "任务日程" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "新建日程" })).toBeTruthy();
});

it("switches global locale on demand via runtime and falls back cleanly to zh-CN slices", () => {
  render(
    <>
      <Empty />
      <Scheduler defaultDate="2026-06-01" />
    </>,
  );

  expect(screen.getByText("暂无数据")).toBeTruthy();
  expect(screen.getByRole("region", { name: "任务日程" })).toBeTruthy();

  act(() => {
    addI18nMessages({ "en-US": cedarEnUS });
    selectLocale("en-US");
  });

  expect(getLocale()).toBe("en-US");
  expect(screen.getByText("No Data")).toBeTruthy();
  expect(screen.getByRole("region", { name: "Task schedule" })).toBeTruthy();

  act(() => {
    selectLocale("zh-CN");
  });

  expect(getLocale()).toBe("zh-CN");
  expect(screen.getByText("暂无数据")).toBeTruthy();
  expect(screen.getByRole("region", { name: "任务日程" })).toBeTruthy();
});
