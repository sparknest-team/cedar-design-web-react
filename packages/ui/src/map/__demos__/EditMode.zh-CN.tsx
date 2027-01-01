import { useState } from "react";
import type { MapValue } from "@cedar-design/ui-react";

type InteractionMode = "editable" | "readonly" | "disabled" | "read-pretty";
type TriggerEditMode = "direct" | "click" | "dblclick";

export default function EditModeDemo() {
  const [interactionMode, setInteractionMode] = useState<InteractionMode>("editable");
  const [editMode, setEditMode] = useState<TriggerEditMode>("direct");
  const [showEditButton, setShowEditButton] = useState(true);
  const [location, setLocation] = useState<MapValue | null>({
    longitude: 121.473701,
    latitude: 31.230416,
    name: "人民广场",
    address: "上海市黄浦区人民大道200号",
    province: "上海市",
    city: "上海市",
  });

  const isDisabled = interactionMode === "disabled";
  const isReadonly = interactionMode === "readonly";
  const isReadPretty = interactionMode === "read-pretty";
  const isMapReadonly = interactionMode === "readonly" || interactionMode === "read-pretty";

  const modeHint =
    interactionMode === "disabled"
      ? "当前为禁用态：MapSelect 与内联 Map 均锁定交互。"
      : interactionMode === "readonly"
        ? "当前为只读态：内联 Map 仍可拖拽/缩放浏览，但禁止改点、定位与地址微调；MapSelect 保留回显且禁止打开弹窗。"
        : interactionMode === "read-pretty"
          ? "当前为阅读态：MapSelect 切换为纯阅读展示，内联 Map 同步处于只读浏览态。"
          : editMode === "dblclick"
            ? "当前为可编辑态（dblclick）：展示为无边框参考文本与悬停编辑图标，双击（或点击编辑图标 / 聚焦后按 Enter / Space / F2）打开选点弹窗。"
            : editMode === "click"
              ? "当前为可编辑态（click）：展示为无边框参考文本与悬停编辑图标，单击（或点击编辑图标 / 聚焦后按 Enter / Space / F2）打开选点弹窗。"
              : "当前为可编辑态（direct）：展示为标准表单触发器，单击打开选点弹窗；内联 Map 支持检索、拖拽选点与地址微调。";

  return (
    <CSpace direction="column" align="stretch">
      <CSpace wrap align="center">
        <span>交互状态：</span>
        <CRadioGroup
          aria-label="交互状态"
          variant="enclosed"
          size="sm"
          value={interactionMode}
          onChange={next => setInteractionMode(next as InteractionMode)}
          options={[
            { label: "可编辑", value: "editable" },
            { label: "只读", value: "readonly" },
            { label: "禁用", value: "disabled" },
            { label: "阅读态", value: "read-pretty" },
          ]}
        />
      </CSpace>

      <CSpace wrap align="center">
        <span>MapSelect 编辑触发：</span>
        <CRadioGroup
          aria-label="MapSelect 编辑触发模式"
          variant="enclosed"
          size="sm"
          disabled={interactionMode !== "editable"}
          value={editMode}
          onChange={next => setEditMode(next as TriggerEditMode)}
          options={[
            { label: "direct", value: "direct" },
            { label: "click", value: "click" },
            { label: "dblclick", value: "dblclick" },
          ]}
        />
        <CSpace align="center" size={8}>
          <span>地址微调按钮：</span>
          <CSwitch
            aria-label="显示地址微调按钮"
            value={showEditButton}
            onChange={next => setShowEditButton(next === true)}
          />
        </CSpace>
      </CSpace>

      <p role="status">
        {modeHint} 当前位置：
        {location
          ? `${location.name ? `${location.name} · ` : ""}${location.address || "-"}`
          : "未选择"}
      </p>

      <CMapSelect
        value={location}
        onChange={setLocation}
        editMode={editMode}
        disabled={isDisabled}
        readOnly={isReadonly}
        readPretty={isReadPretty}
        showEditButton={showEditButton}
        showName
        clearable
        emptyValue={null}
        placeholder="选择地点"
      />

      <CMap
        value={location}
        onChange={setLocation}
        disabled={isDisabled}
        readOnly={isMapReadonly}
        showEditButton={showEditButton}
        showName
        style={{ height: 300 }}
      />
    </CSpace>
  );
}
