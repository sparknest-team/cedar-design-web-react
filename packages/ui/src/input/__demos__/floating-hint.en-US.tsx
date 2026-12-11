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
        placeholder="Name"
        clearable
      />
      <CInput
        value={email}
        onValueChange={(next) => setEmail(next ?? "")}
        hint
        variant="standard"
        placeholder="Email"
      />
      <CInput
        value={phone}
        onValueChange={(next) => setPhone(next ?? "")}
        hint
        placeholder="Phone with prefix"
        clearable
        prefix={<> +86 </>}
      />
    </CSpace>
  );
}
