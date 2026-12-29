业务实体通常只持久化关联对象的 ID，而前端既要根据初始 ID 回显可读名称，又要在用户输入关键词时发起远程候选检索并隔离过期响应。

## 1. 从存储 ID 到人员详情与阅读态操作

下方示例初始模型仅保存人员 ID，组件分别完成已选人员信息回显、关键词筛选，以及阅读态（`readPretty`）下的联系操作按钮注入：

<demo src="../src/people-select/__demos__/ReviewContactActions.zh-CN.tsx"></demo>

## 2. 远程候选检索与防抖加载反馈

输入关键词触发异步候选查询，观察输入框加载态与候选列表更新（组件在卸载、关闭或连续快速输入时自动通过 `AbortSignal` 取消上一轮过期请求）：

<demo src="../src/select/__demos__/SelectRemoteResults.zh-CN.tsx"></demo>

## 异步选择验收核对清单

| 关键场景 | 预期行为 |
| --- | --- |
| 初始模型仅有业务 ID | 无需先展开下拉面板即可回显已选项名称 |
| 连续快速修改搜索词 | 较早发出的慢请求返回时不得覆盖最新关键词的候选结果 |
| 只读或 `readPretty` 阅读态 | 不发出冗余的候选列表拉取请求 |
| 多字段共享同一数据源 | 候选缓存与各字段独立选中值互不干扰 |

## 3. 多选择器共享异步数据源

重新加载共享数据源并观察多个选择字段如何复用候选结果且各自保持受控选中值：

<demo src="../src/select/__demos__/SelectSharedSource.zh-CN.tsx"></demo>

## 4. 连续输入下的表单异步校验竞态保护

先触发慢速校验，再立刻修改内容触发第二次校验；即使旧校验晚于新校验返回，表单也只会采纳与当前字段值匹配的最新校验结果：

<demo src="../src/form/__demos__/FormAsyncRace.zh-CN.tsx"></demo>

继续阅读：[PeopleSelect 人员选择](doc:components/people-select) · [Select 下拉框](doc:components/select) · [AutoComplete 自动补全](doc:components/auto-complete)

[返回特色与场景总览](doc:showcase) · [下一站：加载与等待 →](doc:showcase/loading)
