## API

从 `@cedar-design/ui-react/infinite-scroll` 导入 `InfiniteScroll`、`InfiniteScrollProps`、`InfiniteScrollInstance` 和 `InfiniteScrollStatus`，从 `@cedar-design/ui-react/infinite-scroll/style` 导入样式。

### InfiniteScroll Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 当前加载状态；发起加载或重试时会先通过 `onStatusChange` 报告 `'loading'`，请求完成后由调用方更新为下一状态。 | `'idle' \| 'loading' \| 'error' \| 'finished'` | `'idle'` |
| `target` | 用元素或 CSS 选择器指定滚动容器；组件重新渲染时，滚动监听器会自动跟随选择器当前匹配的元素。省略时监听页面滚动。 | `string \| HTMLElement` | - |
| `bottomOffset` | 距离滚动容器底部多远时触发加载，支持像素数值或 CSS 长度。 | `number \| string` | `0` |
| `immediate` | 绑定后是否立即检查一次初始滚动位置以决定是否触发加载。 | `boolean` | `true` |
| `disabled` | 是否暂停触发滚动加载和错误重试操作。 | `boolean` | `false` |

### InfiniteScroll Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 滚动列表主体内容。 |
| `loading` | `ReactNode` | `status="loading"` 时自定义底部加载中提示节点。 |
| `finished` | `ReactNode` | `status="finished"` 时自定义底部加载完毕提示节点。 |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | `status="error"` 时自定义底部失败提示节点；传入渲染函数时可接收 `retry` 重试触发函数。 |

### InfiniteScroll Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStatusChange` | `(value: InfiniteScrollStatus) => void` | 加载或重试开始时率先触发并报告 `'loading'`；若在该回调内同步将组件设为 `disabled` 或卸载组件，会立即取消本次加载请求。 |
| `onLoad` | `() => void` | 处于 `'idle'` 状态且触达底部阈值时触发，用于请求下一页数据。 |
| `onRetry` | `() => void` | 处于 `'error'` 状态且触发重试时调用，用于重新发起失败的请求。 |

### InfiniteScroll Methods

通过 `ref`（类型 `InfiniteScrollInstance`）调用以下实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `check` | `() => void` | 主动重新评估当前滚动位置，满足条件时触发加载。 |
| `retry` | `() => void` | 从 `'error'` 失败状态主动发起一次重试。 |

## Types

```ts
import {
  InfiniteScroll,
  type InfiniteScrollExpose,
  type InfiniteScrollInstance,
  type InfiniteScrollProps,
  type InfiniteScrollStatus,
} from '@cedar-design/ui-react'
```

```ts
export type InfiniteScrollStatus = "idle" | "loading" | "error" | "finished"
export type InfiniteScrollInstance = InfiniteScrollExpose
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-infinite-scroll-error-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-infinite-scroll-loading-gap` | `8px` | `gap` |
| `--c-infinite-scroll-status-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-infinite-scroll-status-font-size` | `var(--c-font-size-md)` | `font-size` |
| `--c-infinite-scroll-status-min-height` | `50px` | `min-height` |
| `--c-infinite-scroll-status-padding` | `12px 0` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-infinite-scroll-error-color: var(--c-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
