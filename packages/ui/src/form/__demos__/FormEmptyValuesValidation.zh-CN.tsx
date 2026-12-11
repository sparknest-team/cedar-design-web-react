import { useRef, useState } from "react";
import type { FormInstance } from "@cedar-design/ui-react/form";
import type { SelectProps } from "@cedar-design/ui-react/select";

const options = [
  { value: 1, label: "研发" },
  { value: 2, label: "产品" },
];

export default function FormEmptyValuesValidation() {
  const formRef = useRef<FormInstance>(null);
  const [department, setDepartment] = useState<SelectProps["value"]>(-1);
  const [result, setResult] = useState("尚未校验");

  async function validate() {
    const errors = await formRef.current?.validate();
    setResult(errors ? "存在必填错误" : "校验通过");
  }

  return (
    <CSpace direction="column">
      <p>先校验初始 -1，再选择部门并校验；点击清空后会回到 -1。</p>
      <CForm
        ref={formRef}
        model={{ department }}
        layout="vertical"
        emptyValues={[null, undefined, -1]}
        onModelChange={next => setDepartment((next.department as SelectProps["value"]) ?? -1)}
      >
        <CFormItem field="department" label="部门" required>
          <CSelect
            value={department}
            options={options}
            editMode="direct"
            clearable
            emptyValue={-1}
            onValueChange={value => setDepartment(value)}
          />
        </CFormItem>
      </CForm>
      <CButton onClick={() => void validate()}>校验</CButton>
      <p role="status">{result}</p>
      <p>
        当前模型：<output>{String(department)}</output>
      </p>
    </CSpace>
  );
}
