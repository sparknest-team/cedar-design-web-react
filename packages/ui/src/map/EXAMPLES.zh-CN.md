用于展示地图位置、逆地址解析与地点搜索，支持通过 `sdk` 传入显式地图 SDK 适配器，在未配置 SDK 时提供安全的降级展示。

## 基础示例

### 基础用法

无需登录或配置密钥即可运行示例。未接入可用地图 SDK 时显示降级提示并禁用搜索，不请求定位权限。

<demo src="./__demos__/MapWithoutSdk.zh-CN.tsx"></demo>

## 内容与展示

### 接入地图 SDK

应用可通过 `sdk` 显式传入 `MapSdk` 适配对象（包含 `Map`、`LngLat`、`MapService` 与 `SearchService`）；显式适配器优先且无需覆盖浏览器原生 `Map`。示例用两个地点实现离线本地适配器：搜索「仓」并选中结果即可更新地址，切换「使用国际地图类型」后 SDK 会用 `google` 重新初始化。接入生产环境时，由应用负责供应商运行时、授权与资源释放。

<demo src="./__demos__/LocalMapAdapter.zh-CN.tsx"></demo>

## 数据与选项

### 国际地图配置

通过 `mapType="google"` 和 `isInternational` 配置国际地图；未接入 SDK 时保留同样的降级展示。启用 `isInternational` 时实际生效地图类型为 `google`，否则使用 `mapType`；SDK 初始化和默认逆地址服务共用该生效类型，显式 `geocoderUrl` 优先。

<demo src="./__demos__/InternationalMap.zh-CN.tsx"></demo>
