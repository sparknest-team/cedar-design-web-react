import { useState } from "react";

export default function FormExtra() {
  const [model, setModel] = useState({ name: "", post: "" });

  return (
    <CForm model={model}>
      <CFormItem
        field="name"
        label="用户名"
        required
        extra={<div>将在工单记录中展示该名称</div>}
      >
        <CInput
          type="text"
          placeholder="请输入"
          value={model.name}
          onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="post"
        label="岗位名称"
        required
        extra={<div>请填写当前所属岗位</div>}
        help={<div>自定义校验或辅助提示信息</div>}
      >
        <CInput
          type="text"
          placeholder="请输入"
          value={model.post}
          onValueChange={post => setModel(previous => ({ ...previous, post: post ?? "" }))}
        />
      </CFormItem>
    </CForm>
  );
}
