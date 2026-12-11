## 基础示例

### 基础用法

<demo src="./__demos__/ColumnManagerBasic.zh-CN.tsx"></demo>

## Table 组合与持久化

### 与 Table 组合：不分组

<demo src="./__demos__/ColumnManagerDemo.zh-CN.tsx"></demo>

### 与 Table 组合：分组与持久化

使用末列表头设置按钮或列标题菜单调整列，再保存并恢复布局。

<demo src="./__demos__/ColumnManagerGrouped.zh-CN.tsx"></demo>

### 按钮切换抽屉 / 弹窗

<demo src="./__demos__/ColumnManagerContainers.zh-CN.tsx"></demo>

## 异步目录与搜索

### 异步目录与远程搜索

示例在本地模拟异步列搜索。

<demo src="./__demos__/ColumnManagerRemote.zh-CN.tsx"></demo>

## 更多示例

### 列目录与搜索失败后恢复

<demo src="./__demos__/CatalogRecovery.zh-CN.tsx"></demo>

### 保留实例方法

先保存实例方法，再更新候选列。读取列顺序可以检查新列是否插在订单编号之前。重设基线后，下一次读取只移动新加入的列。

<demo src="./__demos__/RetainedColumnManager.zh-CN.tsx"></demo>
