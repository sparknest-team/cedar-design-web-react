import { useState } from "react";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { SectionVariant } from "@cedar-design/ui-react/section";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const sizeOptions = sizes.map(value => ({ value, label: value.toUpperCase() }));
const editModeOptions = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];
const variantOptions = [
  { value: "heading-line", label: "标题线" },
  { value: "plain", label: "仅标题" },
  { value: "outline", label: "描边分区" },
];

const eventOptions = [
  { value: "abnormal", label: "多元异常" },
  { value: "equipment", label: "设备故障" },
  { value: "network", label: "网络中断" },
  { value: "power", label: "电力中断" },
  { value: "sensor", label: "传感器告警" },
];
const levelOptions = [
  { value: "1", label: "一级" },
  { value: "2", label: "二级" },
  { value: "3", label: "三级" },
  { value: "4", label: "四级" },
  { value: "5", label: "五级" },
];
const tagsOptions = [
  { value: "review", label: "待审核" },
  { value: "urgent", label: "紧急" },
  { value: "repeat", label: "重复发生" },
  { value: "external", label: "外部协作" },
  { value: "followup", label: "待回访" },
];
const remoteOptions = [
  { value: "review", label: "复核告警" },
  { value: "logs", label: "检查日志" },
  { value: "metrics", label: "核对指标" },
  { value: "contact", label: "联系值班员" },
  { value: "dispatch", label: "派发工单" },
];
const onsiteOptions = [
  { value: "review", label: "现场核验" },
  { value: "inspect", label: "巡检设备" },
  { value: "isolate", label: "隔离故障" },
  { value: "replace", label: "更换部件" },
  { value: "retest", label: "恢复测试" },
];
const skillOptions = ["L1", "L2", "L3", "L4", "L5"].map(value => ({ value, label: value }));
const certificateOptions = [
  { value: "electric", label: "低压电工证" },
  { value: "entry", label: "进仓许可" },
  { value: "height", label: "登高证" },
  { value: "high", label: "高压电工证" },
  { value: "welding", label: "焊接作业证" },
];

const toStringList = (value: unknown) =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];

export default function FormSection() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [variant, setVariant] = useState<SectionVariant>("heading-line");
  const [itemDivider, setItemDivider] = useState(true);
  const [showDetails, setShowDetails] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [model, setModel] = useState({
    event: "",
    level: "3",
    tags: [] as string[],
    remote: ["review"],
    onsite: ["review"],
    safety: "",
    points: "1",
    skill: "L3",
    certificates: ["electric", "entry", "height", "high"],
  });

  return (
    <div>
      <CForm layout="vertical">
        <CFormItem label="表单尺寸">
          <CRadioGroup
            aria-label="表单尺寸"
            options={sizeOptions}
            value={size}
            onValueChange={next => {
              if (next === "xs" || next === "sm" || next === "md" || next === "lg" || next === "xl") setSize(next);
            }}
          />
        </CFormItem>
        <CFormItem label="编辑模式">
          <CRadioGroup
            aria-label="编辑模式"
            options={editModeOptions}
            value={editMode}
            onValueChange={next => {
              if (next === "direct" || next === "click" || next === "dblclick") setEditMode(next);
            }}
          />
        </CFormItem>
        <CFormItem label="分组风格">
          <CRadioGroup
            aria-label="分组风格"
            options={variantOptions}
            value={variant}
            onValueChange={next => {
              if (next === "heading-line" || next === "plain" || next === "outline") setVariant(next);
            }}
          />
        </CFormItem>
        <CFormItem label="展示选项">
          <CSpace wrap>
            <CCheckbox checked={itemDivider} onValueChange={next => setItemDivider(next === true)}>
              字段分割线
            </CCheckbox>
            <CCheckbox checked={showDetails} onValueChange={next => setShowDetails(next === true)}>
              显示处置要点
            </CCheckbox>
            <CCheckbox checked={showMarker} onValueChange={next => setShowMarker(next === true)}>
              显示标题标记
            </CCheckbox>
          </CSpace>
        </CFormItem>
      </CForm>
      <p>切换风格会保留已填内容。描边分区使用外框表示分组范围。</p>

      <CForm
        size={size}
        itemDivider={itemDivider}
        model={model}
        layout="horizontal"
        labelColFlex="7rem"
        editMode={editMode}
      >
        <CFormItem field="event" rules={[{ required: true, message: "请选择事件类型" }]} label="事件类型" required>
          <CSelect
            clearable
            options={eventOptions}
            value={model.event}
            onValueChange={event => setModel(previous => ({ ...previous, event: typeof event === "string" ? event : "" }))}
          />
        </CFormItem>
        <CFormItem field="level" rules={[{ required: true, message: "请选择事件级别" }]} label="事件级别" required>
          <CSelect
            options={levelOptions}
            value={model.level}
            onValueChange={level => setModel(previous => ({ ...previous, level: typeof level === "string" ? level : "" }))}
          />
        </CFormItem>
        <CFormItem field="tags" label="标签">
          <CSelect
            multiple
            options={tagsOptions}
            value={model.tags}
            onValueChange={tags => setModel(previous => ({ ...previous, tags: toStringList(tags) }))}
          />
        </CFormItem>
        <CFormItem field="remote" label="远程处置SOP">
          <CSelect
            multiple
            options={remoteOptions}
            value={model.remote}
            onValueChange={remote => setModel(previous => ({ ...previous, remote: toStringList(remote) }))}
          />
        </CFormItem>

        <CSection title="现场处置" variant={variant} showMarker={showMarker}>
          <CFormItem field="onsite" label="现场处置SOP">
            <CSelect
              multiple
              options={onsiteOptions}
              value={model.onsite}
              onValueChange={onsite => setModel(previous => ({ ...previous, onsite: toStringList(onsite) }))}
            />
          </CFormItem>
          <CFormItem field="safety" required rules={[{ required: true, message: "请填写安全须知" }]} label="安全须知">
            <CTextarea
              maxLength={200}
              showWordLimit
              value={model.safety}
              onValueChange={safety => setModel(previous => ({ ...previous, safety: safety ?? "" }))}
            />
          </CFormItem>
          {showDetails && (
            <CFormItem field="points" label="处置要点">
              <CTextarea
                maxLength={200}
                showWordLimit
                value={model.points}
                onValueChange={points => setModel(previous => ({ ...previous, points: points ?? "" }))}
              />
            </CFormItem>
          )}
        </CSection>
        {variant !== "outline" && <CDivider />}

        <CFormItem field="skill" label="技能等级">
          <CSelect
            options={skillOptions}
            value={model.skill}
            onValueChange={skill => setModel(previous => ({ ...previous, skill: typeof skill === "string" ? skill : "" }))}
          />
        </CFormItem>
        <CFormItem field="certificates" label="作业证">
          <CSelect
            multiple
            options={certificateOptions}
            value={model.certificates}
            onValueChange={certificates => setModel(previous => ({ ...previous, certificates: toStringList(certificates) }))}
          />
        </CFormItem>
        <CButton htmlType="submit" status="primary">提交</CButton>
      </CForm>
    </div>
  );
}
