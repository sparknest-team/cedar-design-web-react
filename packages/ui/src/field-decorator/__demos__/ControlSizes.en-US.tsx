import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["outline", "filled", "standard"] as const;
const options = [
  { value: "beijing", label: "Beijing" },
  { value: "shanghai", label: "Shanghai" },
];
const cascaderOptions = [{ value: "china", label: "China", children: options }];

const selectedOptions = [
  ...options,
  {
    value: "long",
    label:
      "A very long selected option label for overflow comparison — full text preview keeps the selected value unchanged.",
  },
];
const selectedCascaderOptions = [
  { value: "china", label: "China", children: selectedOptions },
];
export default function ControlSizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [revision, setRevision] = useState(0);
  return (
    <section
      aria-label="Form control size comparison"
      style={{ display: "grid", gap: 24 }}
    >
      <CSpace wrap size={12}>
        <CRadioGroup
          value={size}
          onValueChange={(next) => {
            const selection = sizes.find((item) => item === next);
            if (selection) setSize(selection);
          }}
          aria-label="Comparison size"
        >
          {sizes.map((item) => (
            <CRadio key={item} value={item}>
              {item}
            </CRadio>
          ))}
        </CRadioGroup>
        <CRadioGroup
          value={variant}
          onValueChange={(next) => {
            const selection = variants.find((item) => item === next);
            if (selection) setVariant(selection);
          }}
          aria-label="Comparison variant"
        >
          {variants.map((item) => (
            <CRadio key={item} value={item}>
              {item}
            </CRadio>
          ))}
        </CRadioGroup>
      </CSpace>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          alignItems: "start",
          gap: "24px 16px",
        }}
      >
        <div data-control="Input" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Input
          </p>
          <CInput size={size} variant={variant} placeholder="Input" />
        </div>
        <div data-control="Button" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Button
          </p>
          <CButton size={size} variant="outline">
            Button
          </CButton>
        </div>
        <div data-control="Select" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Select
          </p>
          <CFormItem layout="vertical" hideLabel>
            <CSelect
              size={size}
              variant={variant}
              options={options}
              placeholder="Select"
            />
          </CFormItem>
        </div>
        <div data-control="Date" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Date
          </p>
          <CDate size={size} variant={variant} placeholder="Date" />
        </div>
        <div data-control="Time" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Time
          </p>
          <CTime size={size} variant={variant} placeholder="Time" />
        </div>
        <div data-control="InputNumber" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            InputNumber
          </p>
          <CInputNumber
            size={size}
            variant={variant}
            placeholder="Number"
            style={{ width: "100%" }}
          />
        </div>
        <div data-control="AutoComplete" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            AutoComplete
          </p>
          <CAutoComplete
            size={size}
            variant={variant}
            options={options}
            placeholder="AutoComplete"
            style={{ width: "100%" }}
          />
        </div>
        <div data-control="Cascader" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            Cascader
          </p>
          <CCascader
            size={size}
            variant={variant}
            options={cascaderOptions}
            placeholder="Cascader"
          />
        </div>
        <div data-control="DateRange" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            DateRange
          </p>
          <CDateRange
            size={size}
            variant={variant}
            placeholder={["Start", "End"]}
          />
        </div>
        <div data-control="TimeRange" style={{ minWidth: 0 }}>
          <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
            TimeRange
          </p>
          <CTimeRange
            size={size}
            variant={variant}
            placeholder={["Start", "End"]}
          />
        </div>
      </div>
      <section
        aria-label="Selected control size comparison"
        style={{ display: "grid", gap: 24 }}
      >
        <CSpace wrap align="center" size={12}>
          <span>Selected, clearable and single-line multiple values</span>
          <span>Hover or focus truncated text; tap on touch screens</span>
          <CButton
            size="sm"
            variant="outline"
            onClick={() => setRevision((current) => current + 1)}
          >
            Reset
          </CButton>
        </CSpace>
        <div
          key={revision}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            alignItems: "start",
            gap: "24px 16px",
          }}
        >
          <div data-control="InputValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Input · clearable
            </p>
            <CInput
              defaultValue={"Beijing"}
              size={size}
              variant={variant}
              clearable
              placeholder="Input value"
            />
          </div>
          <div data-control="ButtonReference" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Button · reference
            </p>
            <CButton size={size} variant="outline">
              Button
            </CButton>
          </div>
          <div data-control="SelectValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · clearable
            </p>
            <CFormItem layout="vertical" hideLabel>
              <CSelect
                defaultValue={"beijing"}
                size={size}
                variant={variant}
                options={selectedOptions}
                clearable
                placeholder="Select value"
              />
            </CFormItem>
          </div>
          <div data-control="CascaderValue" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · clearable
            </p>
            <CCascader
              defaultValue={"beijing"}
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              clearable
              placeholder="Cascader value"
            />
          </div>
          <div data-control="SelectMultiple" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · multiple / nowrap
            </p>
            <CFormItem layout="vertical" hideLabel>
              <CSelect
                defaultValue={["beijing", "shanghai"]}
                size={size}
                variant={variant}
                options={selectedOptions}
                multiple
                tagNowrap
                clearable
                placeholder="Select multiple"
              />
            </CFormItem>
          </div>
          <div data-control="CascaderMultiple" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · multiple / nowrap
            </p>
            <CCascader
              defaultValue={["beijing", "shanghai"]}
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Cascader multiple"
            />
          </div>
          <div data-control="SelectOverflow" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Select · long values / nowrap
            </p>
            <CFormItem layout="vertical" hideLabel>
              <CSelect
                defaultValue={["long", "beijing", "shanghai"]}
                editMode="direct"
                size={size}
                variant={variant}
                options={selectedOptions}
                multiple
                tagNowrap
                clearable
                placeholder="Select long values"
              />
            </CFormItem>
          </div>
          <div data-control="CascaderOverflow" style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14, lineHeight: "20px" }}>
              Cascader · long values / nowrap
            </p>
            <CCascader
              defaultValue={["long", "beijing", "shanghai"]}
              editMode="direct"
              size={size}
              variant={variant}
              options={selectedCascaderOptions}
              multiple
              tagNowrap
              clearable
              placeholder="Cascader long values"
            />
          </div>
        </div>
      </section>
    </section>
  );
}
