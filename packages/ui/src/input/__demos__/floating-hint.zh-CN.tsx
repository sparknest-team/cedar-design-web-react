import { useState } from "react";
export default function DemoFloatingHint() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CInput
        value={name}
        onValueChange={(next) => setName(next ?? "")}
        hint
        placeholder="姓名"
        clearable
      />
      <CInput
        value={email}
        onValueChange={(next) => setEmail(next ?? "")}
        hint
        variant="standard"
        placeholder="邮箱"
      />
      <CInput
        value={phone}
        onValueChange={(next) => setPhone(next ?? "")}
        hint
        placeholder="带前缀的电话"
        clearable
        prefix={<> +86 </>}
      />
    </CSpace>
  );
}
