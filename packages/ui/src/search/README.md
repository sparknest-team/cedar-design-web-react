# Search

onSearch 的结果对象包含提交的 modelValue。示例展示行内搜索和双击编辑已保存关键词，两种操作均会更新下方的提交结果。

```tsx
import { useState } from "react";

export default function TicketSearch() {
  const [submitted,setSubmitted] = useState("");
  return <section>
    <CSearch label="搜索工单" recentSearches={["登录失败"]} searchButton clearable
      onSearch={result => setSubmitted(result.modelValue ?? "")}/>
    <CSearch editMode="dblclick" label="编辑已存关键词" defaultValue="重置密码"
      buttonText="按已存关键词搜索" onSearch={result => setSubmitted(result.modelValue ?? "")}/>
    <output aria-label="已提交的关键词">{submitted}</output>
  </section>;
}
```

默认值生效后的属性可用 `SearchResolvedProps` 表示，其中包含字段数组和历史记录条数上限。

等待搜索结果时，设置 `loading` 可以阻止重复提交并收起历史记录。用户仍可编辑或清空关键词。加载结束后，下一次搜索会使用父组件已接受的值。

使用 React 的 `Activity` 隐藏搜索区域时，尚未触发的搜索会取消。恢复显示后，关键词保留，历史记录保持收起。再次聚焦输入框即可查看历史。

用 `buttonProps={{ htmlType: "submit", form: "results" }}` 可让搜索按钮提交指定表单。使用链接时传入 `component: "a"` 和 `href`。在按钮的 `onClick` 中调用 `event.preventDefault()` 可以同时取消默认操作和本次搜索。

[API 参考](API.zh-CN.md)
