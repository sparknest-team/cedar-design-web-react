import { Activity, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const budget = { general: "", project: "" };

export default function ActivityValidation() {
  const form = useRef<FormInstance>(null);
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <button type="button" onClick={() => setVisible(value => !value)}>{visible ? "Hide project budget" : "Show project budget"}</button>
      <button type="button" onClick={() => form.current?.setFields({
        general: { message: "Enter the general budget." },
        project: { message: "Enter a purpose for the project budget." },
      })}>Set initial errors</button>
      <button type="button" onClick={() => form.current?.setFields({
        project: { message: "The project budget exceeds the limit." },
      })}>Update project budget error</button>
      <button type="button" onClick={() => form.current?.clearValidate()}>Clear validation</button>
      <CForm ref={form} model={budget} layout="vertical">
        <CForm.Item label="Budget review">
          <CForm.Item field="general" noStyle>
            <CInput aria-label="General budget" placeholder="General budget" />
          </CForm.Item>
          <Activity mode={visible ? "visible" : "hidden"}>
            <CForm.Item field="project" noStyle>
              <CInput aria-label="Project budget" placeholder="Project budget" />
            </CForm.Item>
          </Activity>
        </CForm.Item>
      </CForm>
    </section>
  );
}
