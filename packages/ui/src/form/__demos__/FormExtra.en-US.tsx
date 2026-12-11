import { useState } from "react";

export default function FormExtra() {
  const [model, setModel] = useState({ name: "", post: "" });

  return (
    <CForm model={model}>
      <CFormItem
        field="name"
        label="Username"
        required
        extra={<div>Displayed on work order records</div>}
      >
        <CInput
          type="text"
          placeholder="Enter a value"
          value={model.name}
          onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
        />
      </CFormItem>
      <CFormItem
        field="post"
        label="Role title"
        required
        extra={<div>Enter your current job title</div>}
        help={<div>Custom validation or helper message</div>}
      >
        <CInput
          type="text"
          placeholder="Enter a value"
          value={model.post}
          onValueChange={post => setModel(previous => ({ ...previous, post: post ?? "" }))}
        />
      </CFormItem>
    </CForm>
  );
}
