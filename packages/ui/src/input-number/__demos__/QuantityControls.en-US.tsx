import type { InputNumberProps } from "@cedar-design/ui-react/input-number";
import { useState, useRef, useEffect, useCallback } from "react";
type Model = number | null | undefined;
type Decision = "allow" | "reject" | "fail" | "cancel";
export default function QuantityControls() {
  const [value, setValue] = useState<Model>(2),
    [approved, setApproved] = useState<Model>(2);
  const [blocked, setBlocked] = useState(false),
    [pending, setPending] = useState(false);
  const [lastStep, setLastStep] = useState("—"),
    [status, setStatus] = useState("—");
  const decision = useRef<((outcome: Decision) => void) | undefined>(undefined);
  useEffect(() => () => decision.current?.("cancel"), []);
  const [disableInput, setDisableInput] = useState(true);
  const [disableIncrement, setDisableIncrement] = useState(false);
  const [disableDecrement, setDisableDecrement] = useState(false);
  const [incrementButton, setIncrementButton] = useState(true);
  const [decrementButton, setDecrementButton] = useState(true);
  const [press, setPress] = useState(true);
  const beforeCommit = useCallback<
    NonNullable<InputNumberProps["beforeCommit"]>
  >(({ value: next }, _done, { signal }) => {
    if (signal.aborted) return false;
    setStatus("Waiting for " + String(next ?? "empty"));
    setPending(true);
    return new Promise<void | false>((resolve, reject) => {
      function cancel() {
        finish("cancel");
      }
      function finish(outcome: Decision) {
        signal.removeEventListener("abort", cancel);
        decision.current = undefined;
        setPending(false);
        if (outcome === "fail") {
          setStatus("Request failed; previous value retained");
          reject(new Error("Quantity request failed"));
          return;
        }
        setStatus(
          outcome === "cancel"
            ? "Cancelled; the old result is ignored"
            : outcome === "allow"
              ? "Approved"
              : "Rejected",
        );
        resolve(outcome === "allow" ? undefined : false);
      }
      decision.current = finish;
      signal.addEventListener("abort", cancel, { once: true });
    });
  }, []);
  return (
    <div>
      <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>
        Quantity controls and step direction
      </h4>
      <CSpace wrap>
        <CCheckbox
          editMode="direct"
          checked={disableInput}
          onValueChange={(next) => setDisableInput(next === true)}
        >
          Buttons only
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={disableIncrement}
          onValueChange={(next) => setDisableIncrement(next === true)}
        >
          Disable increase
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={disableDecrement}
          onValueChange={(next) => setDisableDecrement(next === true)}
        >
          Disable decrease
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={incrementButton}
          onValueChange={(next) => setIncrementButton(next === true)}
        >
          Show increase
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={decrementButton}
          onValueChange={(next) => setDecrementButton(next === true)}
        >
          Show decrease
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={press}
          onValueChange={(next) => setPress(next === true)}
        >
          Long press
        </CCheckbox>
      </CSpace>
      <CInputNumber
        value={value}
        onValueChange={setValue}
        editMode="direct"
        mode="button"
        min={0}
        max={10}
        aria-label="Quantity controls"
        disableInput={disableInput}
        disableIncrement={disableIncrement}
        disableDecrement={disableDecrement}
        incrementButton={incrementButton}
        decrementButton={decrementButton}
        press={press}
        onStep={(next, direction) => setLastStep(direction + ": " + next)}
      />
      <p role="status">Accepted step: {lastStep}</p>
      <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>
        Approve, reject or cancel an asynchronous commit
      </h4>
      <p>
        Step, type or clear the value, then choose an approval result below.
        Pending operations cannot overlap. External updates and disabling cancel
        the old request.
      </p>
      <CInputNumber
        value={approved}
        onValueChange={setApproved}
        editMode="direct"
        mode="button"
        clearable
        loadingMode="line"
        disabled={blocked}
        aria-label="Asynchronous quantity"
        beforeCommit={beforeCommit}
      />
      <CSpace wrap>
        <CButton
          disabled={!pending}
          onClick={() => decision.current?.("allow")}
        >
          Approve
        </CButton>
        <CButton
          disabled={!pending}
          onClick={() => decision.current?.("reject")}
        >
          Reject
        </CButton>
        <CButton disabled={!pending} onClick={() => decision.current?.("fail")}>
          Simulate failure
        </CButton>
        <CButton onClick={() => setApproved(10)}>
          Set external value to 10
        </CButton>
        <CButton onClick={() => setBlocked((v) => !v)}>
          {blocked ? "Enable control" : "Disable control"}
        </CButton>
      </CSpace>
      <p role="status">
        {status} · Committed value: {approved ?? "—"}
      </p>
    </div>
  );
}
