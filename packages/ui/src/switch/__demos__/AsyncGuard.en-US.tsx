import { useCallback, useState } from "react";

const wait = () => new Promise<void>(resolve => setTimeout(resolve, 500));

export default function AsyncGuard() {
  const [result, setResult] = useState("Ready");

  const allow = useCallback(async () => {
    await wait();
    setResult("Allowed");
    return true;
  }, []);
  const deny = useCallback(async () => {
    await wait();
    setResult("Blocked");
    return false;
  }, []);
  const reject = useCallback(async () => {
    await wait();
    setResult("Rejected");
    throw new Error("Demo rejection");
  }, []);

  return <CSpace direction="column">
    <label>Allow after 500ms <CSwitch aria-label="Async allow" beforeChange={allow} /></label>
    <label>Return false <CSwitch aria-label="Async deny" beforeChange={deny} /></label>
    <label>Reject Promise <CSwitch aria-label="Async rejection" beforeChange={reject} /></label>
    <output aria-live="polite">{result}</output>
  </CSpace>;
}
