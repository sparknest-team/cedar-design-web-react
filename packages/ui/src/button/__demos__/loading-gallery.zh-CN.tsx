import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const modes = ["default", "fill", "line"] as const;
const types = ["circle", "wave", "cube", "rect", "disappear"] as const;
export default function ButtonLoadingGallery() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [mode, setMode] = useState<(typeof modes)[number]>("default");
  const [stacked, setStacked] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="布局" field="mode">
          <CRadioGroup
            value={mode}
            options={[...modes]}
            variant="enclosed"
            aria-label="加载模式"
            onValueChange={(next) => {
              const selected = modes.find((item) => item === next);
              if (selected) setMode(selected);
            }}
          />
        </CFormItem>
        <CFormItem label="尺寸" field="size">
          <CRadioGroup
            disabled={mode === "line"}
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="加载尺寸"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
      </CForm>
      <CCheckbox
        checked={stacked}
        onValueChange={(next) => setStacked(next === true)}
      >
        图文堆叠（stacked）
      </CCheckbox>
      {mode === "line" && (
        <p>
          line 使用底部进度线，loading-type 和 loading-size 不适用；可通过
          loading-color 调整颜色。
        </p>
      )}
      <CSpace wrap>
        {(mode === "line" ? (["line"] as const) : types).map((type) => (
          <CButton
            key={type}
            loading
            stacked={stacked}
            loadingType={type === "line" ? "circle" : type}
            loadingMode={mode}
            loadingSize={size}
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 1v14M1 8h14" stroke="currentColor" />
              </svg>
            }
          >
            {type}
          </CButton>
        ))}
      </CSpace>
    </CSpace>
  );
}
