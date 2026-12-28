import { useState } from "react";
import { LoadingOverlay } from "@cedar-design/ui-react/loading";
import "@cedar-design/ui-react/loading/style";

export default function OverlayDemo() {
  const [basic, setBasic] = useState(false);
  const [basicHost, setBasicHost] = useState<HTMLDivElement | null>(null);
  const [configured, setConfigured] = useState(false);
  const [configuredHost, setConfiguredHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <CSpace direction="column">
        <h4>简单用法</h4>
        <CSwitch
          aria-label="简单用法"
          editMode="direct"
          value={basic}
          onValueChange={(value) => setBasic(value === true)}
        />
        <CCard
          ref={setBasicHost}
          title="介绍"
          description="LoadingOverlay 在当前容器内渲染加载遮罩，保留原有内容结构。"
        />
        <h4>复杂配置</h4>
        <CSwitch
          aria-label="复杂配置"
          editMode="direct"
          value={configured}
          onValueChange={(value) => setConfigured(value === true)}
        />
        <CCard
          ref={setConfiguredHost}
          title="介绍"
          description="LoadingOverlay 在当前容器内渲染加载遮罩，保留原有内容结构。"
        />
      </CSpace>
      <LoadingOverlay host={basicHost} loading={basic} />
      <LoadingOverlay
        host={configuredHost}
        loading={configured}
        tip="加载中..."
        color="var(--c-sys-color-action-primary)"
        background="color-mix(in srgb, var(--c-sys-color-surface-page) 72%, transparent)"
      />
    </>
  );
}
