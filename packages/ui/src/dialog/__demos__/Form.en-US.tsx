import { useState } from "react";
import type { DialogBeforeClose } from "@cedar-design/ui-react/dialog";

const beforeClose: DialogBeforeClose = ({ action }, done, { signal }) => {
  if (action !== "confirm") {
    done();
    return;
  }
  const timer = setTimeout(done, 2000);
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
};

export default function Form() {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState({ name: "", post: "" });
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Form Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Dialog Form" beforeClose={beforeClose}>
        <CForm model={values}>
          <CForm.Item field="name" label="Name">
            <CInput value={values.name} onValueChange={name => setValues(previous => ({ ...previous, name: name ?? "" }))} />
          </CForm.Item>
          <CForm.Item field="post" label="Post">
            <CSelect value={values.post} onValueChange={post => setValues(previous => ({ ...previous, post: String(post ?? "") }))}
              options={Array.from({ length: 4 }, (_, i) => ({ label: "Post" + (i + 1), value: "post" + (i + 1) }))} />
          </CForm.Item>
        </CForm>
      </CDialog>
    </>
  );
}
