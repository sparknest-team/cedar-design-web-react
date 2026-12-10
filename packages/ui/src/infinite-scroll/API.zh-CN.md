## 无限滚动 API

从 `@cedar-design/ui-react/infinite-scroll` 导入 `InfiniteScroll`、`InfiniteScrollProps`、`InfiniteScrollInstance` 和 `InfiniteScrollStatus`，从 `@cedar-design/ui-react/infinite-scroll/style` 导入样式。

### InfiniteScroll 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'idle' \| 'loading' \| 'error' \| 'finished'` | `'idle'` | 当前加载状态；发起加载或重试时会先通过 `onStatusChange` 报告 `'loading'`，请求完成后由调用方更新为下一状态。 |
| `target` | `string \| HTMLElement` | - | 用元素或 CSS 选择器指定滚动容器；组件重新渲染时，滚动监听器会自动跟随选择器当前匹配的元素。省略时监听页面滚动。 |
| `bottomOffset` | `number \| string` | `0` | 距离滚动容器底部多远时触发加载，支持像素数值或 CSS 长度。 |
| `immediate` | `boolean` | `true` | 绑定后是否立即检查一次初始滚动位置以决定是否触发加载。 |
| `disabled` | `boolean` | `false` | 是否暂停触发滚动加载和错误重试操作。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 滚动列表主体内容。 |
| `loading` | `ReactNode` | `status="loading"` 时自定义底部加载中提示节点。 |
| `finished` | `ReactNode` | `status="finished"` 时自定义底部加载完毕提示节点。 |
| `error` | `ReactNode \| ((retry: () => void) => ReactNode)` | `status="error"` 时自定义底部失败提示节点；传入渲染函数时可接收 `retry` 重试触发函数。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onStatusChange` | `(value: InfiniteScrollStatus) => void` | 加载或重试开始时率先触发并报告 `'loading'`；若在该回调内同步将组件设为 `disabled` 或卸载组件，会立即取消本次加载请求。 |
| `onLoad` | `() => void` | 处于 `'idle'` 状态且触达底部阈值时触发，用于请求下一页数据。 |
| `onRetry` | `() => void` | 处于 `'error'` 状态且触发重试时调用，用于重新发起失败的请求。 |

### 实例方法

通过 `ref`（类型 `InfiniteScrollInstance`）调用以下实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `check` | `() => void` | 主动重新评估当前滚动位置，满足条件时触发加载。 |
| `retry` | `() => void` | 从 `'error'` 失败状态主动发起一次重试。 |
