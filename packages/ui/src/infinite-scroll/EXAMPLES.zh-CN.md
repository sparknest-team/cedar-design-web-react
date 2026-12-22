`InfiniteScroll` 负责检测接近滚动底部并驱动分页状态，通过 `status` 与 `onStatusChange` 推进加载流程，不负责请求、数据拼接或列表布局。通常与 `List` 组合使用。

## 基础示例

### 与列表组合

`status` 是唯一分页状态。触底时先通过 `onStatusChange` 更新为 `loading` 再触发 `onLoad`；请求结束后由业务更新为 `idle`、`error` 或 `finished`。

<demo src="./__demos__/InfiniteScrollDemo.zh-CN.tsx"></demo>

## 内容与展示

### 加载失败

请求失败时将 `status` 设为 `error`。默认错误区域和自定义 `error` 渲染内容都可以触发 `onRetry`，重试不会额外触发 `onLoad`。

<demo src="./__demos__/InfiniteScrollRetry.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义状态

通过 `loading`、`finished` 属性自定义底部状态内容，同时可使用数值或 CSS 长度设置 `bottomOffset`。

<demo src="./__demos__/InfiniteScrollCustom.zh-CN.tsx"></demo>

## 生命周期与边界

### 测量绑定生命周期

切换两个滚动容器，停用再激活检测器，观察每个状态周期的加载次数。

<demo src="./__demos__/InfiniteScrollBinding.zh-CN.tsx"></demo>
