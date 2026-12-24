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
          <CFormItem field="name" label="Name">
            <CInput value={values.name} onValueChange={name => setValues(previous => ({ ...previous, name: name ?? "" }))} />
          </CFormItem>
          <CFormItem field="post" label="Post">
            <CSelect value={values.post} onValueChange={post => setValues(previous => ({ ...previous, post: String(post ?? "") }))}>
              <COption value="post1">Post1</COption>
              <COption value="post2">Post2</COption>
              <COption value="post3">Post3</COption>
              <COption value="post4">Post4</COption>
            </CSelect>
          </CFormItem>
        </CForm>
      </CDialog>
    </>
  );
}
