import { useState } from "react";

export default function WatermarkGeometry() {
  const [rotate, setRotate] = useState(0);
  const [gapX, setGapX] = useState(50);
  const [gapY, setGapY] = useState(50);
  const [offsetX, setOffsetX] = useState<number | undefined>(undefined);
  const [offsetY, setOffsetY] = useState<number | undefined>(undefined);
  const [fontSize, setFontSize] = useState(16);
  const [zIndex, setZIndex] = useState(6);
  const [repeat, setRepeat] = useState(true);
  const [staggered, setStaggered] = useState(true);
  const gap: [number, number] = [gapX, gapY];
  const offset: [number, number] = [offsetX ?? gapX / 2, offsetY ?? gapY / 2];
  const form = {
    rotate,
    gap,
    offset,
    font: { fontSize },
    zIndex,
    repeat,
    staggered,
  };
  return (
    <>
      <CForm size="sm" model={form} autoLabelWidth>
        <CRow gutter={16}>
          <CCol span={24}>
            <CFormItem field="rotate" label="rotate">
              <CSlider
                value={rotate}
                onValueChange={(next) =>
                  setRotate(typeof next === "number" ? next : 0)
                }
                min={-180}
                max={180}
              />
            </CFormItem>
          </CCol>
          <CCol span={12}>
            <CFormItem label="gap">
              <CInputGroup>
                <CInputNumber
                  value={gapX}
                  onValueChange={(next) =>
                    setGapX(typeof next === "number" ? next : 50)
                  }
                  placeholder="gap[x]"
                  min={0}
                />
                <CInputNumber
                  value={gapY}
                  onValueChange={(next) =>
                    setGapY(typeof next === "number" ? next : 50)
                  }
                  placeholder="gap[y]"
                  min={0}
                />
              </CInputGroup>
            </CFormItem>
          </CCol>
          <CCol span={12}>
            <CFormItem label="offset">
              <CInputGroup>
                <CInputNumber
                  value={offsetX}
                  onValueChange={(next) =>
                    setOffsetX(typeof next === "number" ? next : undefined)
                  }
                  placeholder="offsetLeft"
                />
                <CInputNumber
                  value={offsetY}
                  onValueChange={(next) =>
                    setOffsetY(typeof next === "number" ? next : undefined)
                  }
                  placeholder="offsetTop"
                />
              </CInputGroup>
            </CFormItem>
          </CCol>
          <CCol span={12}>
            <CFormItem label="fontSize">
              <CInputNumber
                value={fontSize}
                onValueChange={(next) =>
                  setFontSize(typeof next === "number" ? next : 16)
                }
                mode="button"
              />
            </CFormItem>
          </CCol>
          <CCol span={12}>
            <CFormItem label="zIndex">
              <CInputNumber
                value={zIndex}
                onValueChange={(next) =>
                  setZIndex(typeof next === "number" ? next : 6)
                }
                mode="button"
              />
            </CFormItem>
          </CCol>
          <CCol span={6}>
            <CFormItem label="repeat">
              <CSwitch
                value={repeat}
                onValueChange={(next) => setRepeat(next === true)}
              />
            </CFormItem>
          </CCol>
          <CCol span={6}>
            <CFormItem label="staggered">
              <CSwitch
                value={staggered}
                onValueChange={(next) => setStaggered(next === true)}
              />
            </CFormItem>
          </CCol>
        </CRow>
      </CForm>
      <CWatermark content="arco.design" {...form}>
        <div
          style={{
            width: "100%",
            border: "1px solid #e5e6eb",
            boxSizing: "border-box",
          }}
        >
          <CTypography.Title heading={5}> Design system</CTypography.Title>
          <CTypography>
            <CTypography.Paragraph>
              {" "}
              A design is a plan or specification for the construction of an
              object or system or for the implementation of an activity or
              process, or the result of that plan or specification in the form
              of a prototype, product or process. The verb to design expresses
              the process of developing a design.{" "}
            </CTypography.Paragraph>
            <CTypography.Paragraph>
              {" "}
              A design is a plan or specification for the construction of an
              object or system or for the implementation of an activity or
              process, or the result of that plan or specification in the form
              of a prototype, product or process. The verb to design expresses
              the process of developing a design.{" "}
            </CTypography.Paragraph>
          </CTypography>
          <CImage
            src="https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/24e0dd27418d2291b65db1b21aa62254.png~tplv-uwbnlip3yd-webp.webp"
            previewDisabled
            style={{ position: "relative", zIndex: 7 }}
          />
        </div>
      </CWatermark>
    </>
  );
}
