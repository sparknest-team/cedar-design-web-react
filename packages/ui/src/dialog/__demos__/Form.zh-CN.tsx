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
      <CButton onClick={() => setOpen(true)}>打开表单对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="对话框表单" beforeClose={beforeClose}>
        <CForm model={values}>
          <CFormItem field="name" label="姓名">
            <CInput value={values.name} onValueChange={name => setValues(previous => ({ ...previous, name: name ?? "" }))} />
          </CFormItem>
          <CFormItem field="post" label="岗位">
            <CSelect value={values.post} onValueChange={post => setValues(previous => ({ ...previous, post: String(post ?? "") }))}>
              <COption value="post1">岗位 1</COption>
              <COption value="post2">岗位 2</COption>
              <COption value="post3">岗位 3</COption>
              <COption value="post4">岗位 4</COption>
            </CSelect>
          </CFormItem>
        </CForm>
      </CDialog>
    </>
  );
}
