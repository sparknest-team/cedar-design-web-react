import { Activity, useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";

const budget = { general: "", project: "" };

export default function ActivityValidation() {
  const form = useRef<FormInstance>(null);
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <button type="button" onClick={() => setVisible(value => !value)}>{visible ? "隐藏专项预算" : "显示专项预算"}</button>
      <button type="button" onClick={() => form.current?.setFields({
        general: { message: "请填写常规预算。" },
        project: { message: "专项预算缺少用途。" },
      })}>设置初始错误</button>
      <button type="button" onClick={() => form.current?.setFields({
        project: { message: "专项预算超出额度。" },
      })}>更新专项预算错误</button>
      <button type="button" onClick={() => form.current?.clearValidate()}>清除校验</button>
      <CForm ref={form} model={budget} layout="vertical">
        <CForm.Item label="经费审核">
          <CForm.Item field="general" noStyle>
            <CInput aria-label="常规预算" placeholder="常规预算" />
          </CForm.Item>
          <Activity mode={visible ? "visible" : "hidden"}>
            <CForm.Item field="project" noStyle>
              <CInput aria-label="专项预算" placeholder="专项预算" />
            </CForm.Item>
          </Activity>
        </CForm.Item>
      </CForm>
    </section>
  );
}
