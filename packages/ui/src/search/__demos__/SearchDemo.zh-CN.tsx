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
