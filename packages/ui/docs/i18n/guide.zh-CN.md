Cedar React 默认使用简体中文（`zh-CN`），采用**组件级默认切片 + 独立语言包子路径按需引入 + 子树/全局双层作用域**的三层国际化架构。在按需引入单个组件时，仅打入该组件所需的轻量级 `zh-CN` 默认词条切片，不会夹带整份语言字典或其他未使用的语种。

## 设计机制与作用域选型

根据应用的渲染架构与多语言粒度，可在局部 `ConfigProvider` 与全局单例切换之间选择：

| 使用场景 | 推荐配置方式 | 作用域与继承规则 | SSR 并发安全性 | 按需 Tree Shaking |
| --- | --- | --- | --- | --- |
| **SSR / RSC 同构应用（Next.js / Remix）** | 根客户端布局包裹 `<ConfigProvider locale={...}>` | 仅作用于子树，支持多层嵌套覆盖与向上继承 | **安全**（请求级树天然隔离） | 配合 `/locale/<lang>` 子路径仅打包目标语种 |
| **微前端 / 页面局部多语言面板** | 局部容器包裹 `<ConfigProvider locale={...}>` | 优先于父级与全局配置，不影响页面其余区域 | **安全** | 按需导入使用到的语言包 |
| **纯客户端单页应用（CSR SPA）全局切换** | `addI18nMessages` + `useLocale` | 模块级全局单例，基于 `useSyncExternalStore` 驱动未包裹局部 `locale` 的组件 | **禁止在 SSR 请求内调用** | 按需注册所需语言包 |

## 内置语言包与按需子路径

组件库内置 **6 套完整语言包**。推荐优先从 `@cedar-design/ui-react/locale/<lang>` 单语种子路径按需导入（同时兼容标准 BCP-47 大小写如 `/locale/en-US` 与全小写路径 `/locale/en-us`），也可从 `@cedar-design/ui-react/locale` 或包根具名导入：

| 语言名称 | 语言编码（BCP-47） | 按需子路径导入（推荐） | 聚合入口具名导出 | 阅读方向建议 |
| --- | --- | --- | --- | --- |
| 简体中文 | `zh-CN` | `@cedar-design/ui-react/locale/zh-CN` | `cedarZhCN` | `ltr`（默认内置切片，无需额外导入） |
| 英语（美国） | `en-US` | `@cedar-design/ui-react/locale/en-US` | `cedarEnUS` | `ltr` |
| 繁体中文（台湾） | `zh-TW` | `@cedar-design/ui-react/locale/zh-TW` | `cedarZhTW` | `ltr` |
| 繁体中文（香港） | `zh-HK` | `@cedar-design/ui-react/locale/zh-HK` | `cedarZhHK` | `ltr` |
| 日语 | `ja-JP` | `@cedar-design/ui-react/locale/ja-JP` | `cedarJaJP` | `ltr` |
| 波斯语 | `fa-IR` | `@cedar-design/ui-react/locale/fa-IR` | `cedarFaIR` | 建议配合 `dir="rtl"` |

## 子树局部语言配置（推荐）

通过 `ConfigProvider` 的 `locale` 属性可为任意 React 组件子树提供语言包，优先级高于全局语言。多层 `ConfigProvider` 嵌套时，省略 `locale` 的内层会自动沿最近父级继承，整条链均未指定时回退到全局语言：

```tsx
import { useState } from "react";
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { Date as CDate } from "@cedar-design/ui-react/date";
import { Empty } from "@cedar-design/ui-react/empty";
import { Pagination } from "@cedar-design/ui-react/pagination";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";
import cedarZhCN from "@cedar-design/ui-react/locale/zh-CN";

const packMap = {
  "zh-CN": cedarZhCN,
  "en-US": cedarEnUS,
  "ja-JP": cedarJaJP,
} as const;

export default function LocalizedWorkspace() {
  const [lang] = useState<keyof typeof packMap>("en-US");

  return (
    <ConfigProvider locale={packMap[lang]}>
      <CDate defaultValue="2026-04-08" />
      <Pagination total={120} showTotal showJumper />
      <Empty />
    </ConfigProvider>
  );
}
```

> 提示：通过 React Portal 挂载到 `document.body` 的声明式浮层（如 `Dialog`、`Drawer`、`Date` 下拉面板、`Tooltip`）依然保留在所属 React Context 树中，会自动继承触发处所在的 `ConfigProvider` 语言与方向配置。直接通过命令式服务（如 `Dialog.open`）在树外独立渲染的实例默认读取全局语言。

## 全局语言注册与动态切换

仅 `import` 语言包对象不会自动注册或切换全局状态。在纯客户端 SPA 中全局切换默认语言时，先调用 `addI18nMessages` 注册目标语言包，再调用 `useLocale` 切换激活语言（注：`useLocale` 虽然以 `use` 开头，但它是同步命令式切换函数，而非 React Hook，可在应用入口或事件回调中直接调用）：

```ts
import { addI18nMessages, getLocale, useLocale } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import cedarJaJP from "@cedar-design/ui-react/locale/ja-JP";

// 1. 按需注册一个或多个语言包
addI18nMessages({
  "en-US": cedarEnUS,
  "ja-JP": cedarJaJP,
});

// 2. 切换全局激活语言（所有未包裹局部 ConfigProvider.locale 的已挂载组件会自动重渲染）
useLocale("en-US");

// 3. 读取当前全局语言编码（不反映局部 ConfigProvider 的覆盖值）
console.log(getLocale()); // "en-US"
```

- **重复注册保护**：`addI18nMessages(messages, options?)` 默认保留已注册的同名语言包；传入 `{ overwrite: true }` 时会整包替换同名语言包。
- **未注册语言校验**：`useLocale(locale)` 仅接受 `"zh-CN"` 或已注册的语言编码；传入未注册编码会在控制台输出警告并保持当前语言不变。

## 自定义文案覆盖与扩展新语种

### 覆盖部分内置文案

需要定制部分内置组件文案（例如空状态描述、分页总数格式或弹窗按钮文案）时，可基于内置语言包展开并覆写对应字段：

```ts
import { addI18nMessages, useLocale, type CedarLang } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";

const customEnUS: CedarLang = {
  ...cedarEnUS,
  empty: {
    ...cedarEnUS.empty,
    description: "No matching records found",
  },
  pagination: {
    ...cedarEnUS.pagination,
    total: "{0} items in total",
  },
};

addI18nMessages({ "en-US": customEnUS }, { overwrite: true });
useLocale("en-US");
```

### 扩展全新语种与日期库联动

接入内置 6 种语言之外的语种（如韩语 `ko-KR` 或德语 `de-DE`）时，可基于 `CedarLang` 类型契约构造语言包（以 `cedarEnUS` 为兜底基底确保所有模块词条类型齐全），并同步切换业务侧 `dayjs` 等日期库的 locale：

```ts
import dayjs from "dayjs";
import "dayjs/locale/ko";
import { addI18nMessages, useLocale, type CedarLang } from "@cedar-design/ui-react/locale";
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";

export const customKoKR: CedarLang = {
  ...cedarEnUS,
  locale: "ko-KR",
  empty: { description: "데이터가 없습니다" },
  dialog: { confirmButtonText: "확인", cancelButtonText: "취소" },
};

export function switchAppLocale(nextLocale: "en-US" | "ko-KR") {
  addI18nMessages({ "en-US": cedarEnUS, "ko-KR": customKoKR });
  useLocale(nextLocale);
  dayjs.locale(nextLocale === "ko-KR" ? "ko" : "en");
}
```

## 阅读方向（RTL）与服务端渲染（SSR）

### RTL 从右向左排版联动

Cedar React 将**文案语言（`locale`）**与**布局阅读方向（`dir`）**正交解耦——切换语言包不会隐式反转布局。使用波斯语（`fa-IR`）、阿拉伯语等从右向左语言时，请在 `ConfigProvider` 上显式声明 `dir="rtl"`：

```tsx
import { Alert } from "@cedar-design/ui-react/alert";
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { Pagination } from "@cedar-design/ui-react/pagination";
import cedarFaIR from "@cedar-design/ui-react/locale/fa-IR";

export function PersianSection() {
  return (
    <ConfigProvider locale={cedarFaIR} dir="rtl">
      <Alert closable status="info">چیدمان راست‌به‌چپ فعال است.</Alert>
      <Pagination total={50} showTotal />
    </ConfigProvider>
  );
}
```

### SSR 并发请求隔离规范

`addI18nMessages` / `useLocale` / `getLocale` 操作的是**模块级全局单例**，同一 Node.js 进程内的多个并发请求共享同一份状态。**在 Next.js、Remix 或自定义 `renderToString` 服务端渲染中，严禁在请求处理中修改全局语言来做请求隔离**，否则会造成并发请求串染与水合不匹配（Hydration Mismatch）。

在 SSR 应用中，请始终在客户端根布局组件包裹 `<ConfigProvider locale={requestLocale} dir={requestDir}>`，确保服务端输出与客户端水合一致。
