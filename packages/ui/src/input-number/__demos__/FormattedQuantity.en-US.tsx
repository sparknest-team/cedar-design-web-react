import { useState } from "react";

const formatter = (text: string) => text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const parser = (text: string) => text.replace(/,/g, "");

export default function FormattedQuantity() {
  const [value, setValue] = useState<number | null | undefined>(12);
  return (
    <CInputNumber
      value={value}
      onValueChange={setValue}
      formatter={formatter}
      parser={parser}
      clearable
      mode="button"
      prepend="Budget"
      prefix="¥"
      suffix="CNY"
      append="Tax included"
      plus="＋"
      minus="－"
      renderClearIcon={({ clear }) => (
        <CButton htmlType="button" aria-label="Clear amount" onClick={clear}>
          ×
        </CButton>
      )}
    />
  );
}
