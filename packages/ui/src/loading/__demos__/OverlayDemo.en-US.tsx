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
        <h4>Basic usage</h4>
        <CSwitch
          aria-label="Basic usage"
          editMode="direct"
          value={basic}
          onValueChange={(value) => setBasic(value === true)}
        />
        <CCard
          ref={setBasicHost}
          title="Introduction"
          description="LoadingOverlay shows a loading mask inside the current container and preserves the content structure."
        />
        <h4>Advanced configuration</h4>
        <CSwitch
          aria-label="Advanced configuration"
          editMode="direct"
          value={configured}
          onValueChange={(value) => setConfigured(value === true)}
        />
        <CCard
          ref={setConfiguredHost}
          title="Introduction"
          description="LoadingOverlay shows a loading mask inside the current container and preserves the content structure."
        />
      </CSpace>
      <LoadingOverlay host={basicHost} loading={basic} />
      <LoadingOverlay
        host={configuredHost}
        loading={configured}
        tip="Loading..."
        color="var(--c-sys-color-action-primary)"
        background="color-mix(in srgb, var(--c-sys-color-surface-page) 72%, transparent)"
      />
    </>
  );
}
