## 基础示例

### 已保存的位置

地图 SDK 不可用时仍展示已保存的地址。

<demo src="./__demos__/MapWithoutSdk.zh-CN.tsx"></demo>

## 内容与展示

### 接入地图 SDK

示例用两个地点实现本地适配器。搜索「仓」并选中结果即可更新地址。切换「使用国际地图类型」后，SDK 会用 `google` 重新初始化。生效的地图类型也决定默认逆地理解析接口，可用 `geocoderUrl` 覆盖。

示例可以离线运行。接入生产环境时，由应用提供地图供应商的运行时、授权和资源清理。

<demo src="./__demos__/LocalMapAdapter.zh-CN.tsx"></demo>

## 数据与配置

### 地址字段别名

地址选择器读写订单的 `lng`、`lat` 和 `street` 字段。切换到北区仓坐标后，地址会更新，订单号保留。本地逆地理解析支持经度为零。

<demo src="./__demos__/AddressAliases.zh-CN.tsx"></demo>

### 受控 MapSelect

清空地址或恢复初始记录。

<demo src="./__demos__/MapDemo.zh-CN.tsx"></demo>
