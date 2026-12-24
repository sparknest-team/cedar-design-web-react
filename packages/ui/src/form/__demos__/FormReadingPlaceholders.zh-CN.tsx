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
      <p>初始阅读模式：姓名显示“-”，编号和昵称使用各自覆盖；数量 0 仍显示 0。</p>
      <CSpace wrap align="center">
        <CCheckbox checked={reading} onValueChange={next => setReading(next === true)}>
          阅读模式
        </CCheckbox>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="空值占位文本"
          value={emptyText}
          options={[
            { label: "使用默认“-”", value: "-" },
            { label: "使用“暂无”", value: "暂无" },
          ]}
          onValueChange={next => setEmptyText(String(next))}
        />
      </CSpace>
      <CForm model={model} layout="vertical" readPretty={reading} emptyText={emptyText}>
        <CFormItem field="name" label="姓名：继承 Form">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name }))}
          />
        </CFormItem>
        <CFormItem field="code" label="编号：覆盖 FormItem" emptyText="未分配">
          <CInput
            value={model.code}
            onValueChange={code => setModel(previous => ({ ...previous, code }))}
          />
        </CFormItem>
        <CFormItem field="nickname" label="昵称：覆盖字段" emptyText="未分配">
          <CInput
            emptyText="匿名"
            value={model.nickname}
            onValueChange={nickname => setModel(previous => ({ ...previous, nickname }))}
          />
        </CFormItem>
        <CFormItem field="quantity" label="数量">
          <CInputNumber
            value={model.quantity}
            onValueChange={quantity => setModel(previous => ({ ...previous, quantity }))}
          />
        </CFormItem>
      </CForm>
      <p>
        当前模型: <output>{JSON.stringify(model)}</output>
      </p>
    </CSpace>
  );
}
