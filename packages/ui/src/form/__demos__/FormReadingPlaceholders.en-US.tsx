import { useState } from "react";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

export default function FormReadingPlaceholders() {
  const [reading, setReading] = useState(true);
  const [emptyText, setEmptyText] = useState("-");
  const [model, setModel] = useState<{
    name: string | null;
    code: string | null;
    nickname: string | null;
    quantity: InputNumberValue;
  }>({
    name: null,
    code: null,
    nickname: null,
    quantity: 0,
  });

  return (
    <CSpace direction="column" align="stretch">
      <p>
        Initially, reading mode shows “-” for Name, overrides for Code and Nickname, and the valid number 0 for Quantity.
      </p>
      <CSpace wrap align="center">
        <CCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
          Reading mode
        </CCheckbox>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Empty placeholder text"
          value={emptyText}
          options={[
            { label: "Use default “-”", value: "-" },
            { label: "Use “No data”", value: "No data" },
          ]}
          onValueChange={next => setEmptyText(String(next))}
        />
      </CSpace>
      <CForm model={model} layout="vertical" readPretty={reading} emptyText={emptyText}>
        <CFormItem field="name" label="Name: inherits Form">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name }))}
          />
        </CFormItem>
        <CFormItem field="code" label="Code: FormItem override" emptyText="Unassigned">
          <CInput
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code }))}
          />
        </CFormItem>
        <CFormItem field="nickname" label="Nickname: field override" emptyText="Unassigned">
          <CInput
            emptyText="Anonymous"
            value={model.nickname}
            onValueChange={nickname => setModel(previous => ({ ...previous, nickname }))}
          />
        </CFormItem>
        <CFormItem field="quantity" label="Quantity">
          <CInputNumber
            value={model.quantity}
            onValueChange={quantity => setModel(previous => ({ ...previous, quantity }))}
          />
        </CFormItem>
      </CForm>
      <p>
        Current model: <output>{JSON.stringify(model)}</output>
      </p>
    </CSpace>
  );
}
