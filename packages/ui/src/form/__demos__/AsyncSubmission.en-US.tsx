import { useMemo, useState } from "react";
import type { FormRule } from "@cedar-design/ui-react/form";

const available: FormRule = { validator: async (value, done) => {
  await new Promise(resolve => setTimeout(resolve, value === "A-10" ? 1200 : 100));
  done(value === "A-10" ? "This code is already in use." : undefined);
} };

export default function AsyncSubmission() {
  const [code, setCode] = useState("A-10");
  const [result, setResult] = useState("");
  const [allowCode, setAllowCode] = useState(false);
  const [ruleSource] = useState(() => {
    const rules: FormRule[] = [available];
    return { rules, allow: () => { rules[0] = { validator: (_value, done) => done() }; } };
  });
  const model = useMemo(() => ({ code }), [code]);
  return <CForm layout="vertical" model={model}
    onSubmitSuccess={values => setResult(String(values.code))}
    onSubmitFailed={({ errors }) => setResult(errors.code?.message ?? "")}>
    <p>Submit A-10, then select Allow A-10 while validation is pending. The previous result is discarded. Submit again to use the new rule.</p>
    <CForm.Item field="code" label="Depot code" rules={ruleSource.rules} validateTrigger={[]} feedback>
      <CInput value={code} onValueChange={next => setCode(next ?? "")} />
    </CForm.Item>
    <button type="submit">Submit code</button>
    <button type="button" disabled={allowCode} onClick={() => {
      ruleSource.allow();
      setAllowCode(true);
    }}>Allow A-10</button>
    <output aria-label="Latest submission result">{result || "—"}</output>
  </CForm>;
}
