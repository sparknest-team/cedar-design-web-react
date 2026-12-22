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
      prepend={<> 预算 </>}
      prefix={<> ¥ </>}
      suffix={<> 元 </>}
      append={<> 含税 </>}
      plus={<> ＋ </>}
      minus={<> － </>}
      renderClearIcon={({ buttonProps: { type, ...clearProps } }) => (
        <CButton
          {...clearProps}
          htmlType={type}
          size="xs"
          variant="text"
          aria-label="清空金额"
        >
          ×
        </CButton>
      )}
    />
  );
}
