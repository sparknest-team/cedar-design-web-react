Cedar targets desktop and enterprise web applications; Maple targets touch-first mobile applications. Choose the library that matches your input model and information density rather than scaling desktop viewports down for mobile. Check the installed package `peerDependencies` and verify behavior in your target browsers.

## React version and SSR / RSC compatibility

- **React peer range**: Continuously verified against **React 18.3.1+** and **React 19.x** (`peerDependencies`: `^18.3.1 || ^19.0.0`). Under React 19.2 `<Activity>`, selection and text fields automatically abort in-flight async requests and discard uncommitted IME composition drafts when hidden.
- **SSR and hydration**: Components rely on `React.useId` and deterministic initial markup, supporting `renderToString`, `renderToPipeableStream`, and client hydration with zero recoverable errors.
- **Initial filtered Table rows in SSR**: When server-rendered HTML must apply a default table filter on first paint, pass column definitions through the `columns` prop with `filterable.defaultFilteredValue` rather than declaring columns solely via `<TableColumn>` JSX children.
- **Next.js App Router (RSC)**: Every interactive module entry includes the standard `"use client"` directive at the top boundary, so components can be imported directly from root or public subpaths in Next.js 14–16+ App Router with static per-component CSS extraction.

## Server-rendered overlays and portals

Floating components such as `Dialog`, `Drawer`, `Popover`, `Tooltip`, and `Select` mount into `document.body` on the client via `createPortal`.

- **Default portal behavior**: Because `document.body` does not exist in Node SSR, `body`-portalled popups mount cleanly after client hydration without corrupting document root hydration markers. Imperative service calls (`Dialog.confirm(...)`, `Drawer.open(...)`, `Message.info(...)`, `Notification.info(...)`) are safe side-effect-free no-ops on the server.
- **Inline SSR markup**: When an initially open popup or preview stage (such as `ImagePreview`) must appear directly inside the server-rendered HTML string, set `popupContainer={false}` to render it inline in place.

## Standard ESM-first dual package format

`@cedar-design/ui-react`, `@cedar-design/icons-react`, `@cedar-design/shared-react`, and `@cedar-design/use-react` follow the same modern ESM-first dual-format contract:

| Dimension | Contract |
| --- | --- |
| Package module mode | `"type": "module"` |
| ESM output | `es/**/*.js` paired with `es/**/*.d.ts` (preserves native `import` / `export` for tree-shaking) |
| CommonJS output | `es/**/*.cjs` paired with `es/**/*.d.cts` (for Node CJS / Jest `require()` consumers) |
| JavaScript syntax target | **ES2019** (optional chaining `?.` and nullish coalescing `??` are downleveled before publish) |
| Subpath exports | Standard `package.json` `"exports"` map exposing the root entry, component subpaths (`./<component>`), and style entries (`./<component>/style`) |

## Modern bundler compatibility

| Bundler | `"exports"` & `"type": "module"` | On-demand integration | Extra module resolution config |
| --- | --- | --- | --- |
| **Vite 5–8+** | Native | `unplugin-auto-import/vite` + `CedarResolver` | None |
| **Rsbuild / Rspack** | Native | `unplugin-auto-import/rspack` + `CedarResolver` | None |
| **Webpack 5** | Native | `unplugin-auto-import/webpack` + `CedarResolver` | None |
| **Next.js 14–16+** | Native | Public subpath imports or `webpack` plugin | None |
| **Rollup / Rolldown** | Native | `unplugin-auto-import/rollup` + `CedarResolver` | None |

## Legacy Webpack 4 configuration

Webpack 4 predates Node `"exports"` and `"type": "module"`: it ignores `package.json` `"exports"`, omits `.cjs` from default `resolve.extensions`, and enforces strict ESM resolution without Webpack 5's `fullySpecified: false` option.

To integrate with an existing Webpack 4 application, merge the following resolution aliases, `javascript/auto` interop rule, and Babel rule into your CommonJS `webpack.config.cjs` / `webpack.config.js` (Cedar's own published JavaScript already targets ES2019):

```js
const path = require("path");
const AutoImport = require("unplugin-auto-import/webpack");
const { CedarResolver } = require("@cedar-design/resolver-react");

const uiRoot = path.dirname(require.resolve("@cedar-design/ui-react/package.json"));
const iconsRoot = path.dirname(require.resolve("@cedar-design/icons-react/package.json"));

module.exports = {
  mode: "production",
  resolve: {
    // 1. Include .mjs and .cjs in extension resolution
    extensions: [".mjs", ".js", ".cjs", ".jsx", ".ts", ".tsx", ".json"],
    // 2. Map public styles and ESM subpaths for Webpack 4 (place exact style aliases before prefix aliases)
    alias: {
      "@cedar-design/ui-react/style$": path.join(uiRoot, "es/style.css"),
      "@cedar-design/ui-react/reset.css$": path.join(uiRoot, "reset/index.css"),
      "@cedar-design/ui-react": path.join(uiRoot, "es"),
      "@cedar-design/icons-react/style.css$": path.join(iconsRoot, "style.css"),
      "@cedar-design/icons-react$": path.join(iconsRoot, "dist/index.js"),
    },
  },
  module: {
    rules: [
      { test: /\.css$/, use: ["style-loader", "css-loader"] },
      {
        // 3. Use javascript/auto so Webpack 4 handles "type": "module" ESM tree-shaking and CJS interop cleanly
        test: /\.[cm]?js$/,
        include: /node_modules\/@(cedar-design|maple-design|sparknest)/,
        type: "javascript/auto",
      },
      {
        // 4. Transpile application code and third-party dependencies above ES2019 while preserving ESM
        test: /\.[cm]?js$/,
        exclude: file => file.startsWith(uiRoot + path.sep),
        type: "javascript/auto",
        use: {
          loader: "babel-loader",
          options: {
            babelrc: false,
            configFile: false,
            presets: [["@babel/preset-env", { targets: { chrome: "70" }, modules: false }]],
          },
        },
      },
    ],
  },
  plugins: [
    AutoImport({
      resolvers: [CedarResolver()],
      dts: false,
    }),
  ],
};
```

### Configuration details and scope

- **Alias precedence**: Exact stylesheet aliases (`style$` and `reset.css$`) must appear before the `@cedar-design/ui-react` prefix alias so component subpaths (`@cedar-design/ui-react/button` and `@cedar-design/ui-react/button/style`) resolve directly inside `es/`.
- **Syntax target vs. browser CSS support**: The `chrome: "70"` Babel target is strictly a syntax downleveling target for Webpack 4's Acorn parser. It does not supply runtime API polyfills or CSS fallbacks for modern features such as `color-mix()` or `:has()`; always test rendering in your target browsers.

[LLM documentation](doc:guide/llms) · [Import on demand](doc:guide/import-on-demand) · [Maple Design Mobile](https://maple.show/react/)
