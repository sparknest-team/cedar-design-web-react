import { useEffect, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function Service() {
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const pending = timers.current;
    return () => {
      for (const timer of pending) clearTimeout(timer);
    };
  }, []);
  function update() {
    const dialog = CDialog.open({ title: "Submitting", message: "Processing the request…" });
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      dialog.update({ title: "Completed", message: "The request succeeded." });
    }, 800);
    timers.current.add(timer);
  }
  async function awaitAction() {
    const action = await CDialog.open("Choose an action to close this dialog.");
    if (action) Message.info("Dialog action: " + action);
  }
  return (
    <CSpace>
      <CButton onClick={() => CDialog.open("This dialog was opened from a string message.")}>Basic</CButton>
      <CButton onClick={() => CDialog.open({ title: "Global Method", message: "This dialog was opened programmatically." })}>Open</CButton>
      <CButton onClick={update}>Open and Update</CButton>
      <CButton onClick={awaitAction}>Await Action</CButton>
      <CButton
        onClick={() =>
          CDialog.open({
            title: "No Footer Buttons",
            message: "Click the overlay or press Esc to dismiss this dialog.",
            confirmButton: false,
            cancelButton: false,
          })
        }
      >
        Hide Footer Buttons
      </CButton>
    </CSpace>
  );
}
