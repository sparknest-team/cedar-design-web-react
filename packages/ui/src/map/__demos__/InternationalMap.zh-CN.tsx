import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const initialLocation = {
  longitude: -0.1276,
  latitude: 51.5072,
  address: "伦敦示例位置",
};

export default function InternationalMap() {
  const [location, setLocation] =
    useState<Record<string, unknown>>(initialLocation);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" style={{ width: "100%" }}>
        <p style={{ margin: 0 }}>
          国际地图使用 isInternational 和 mapType=&quot;google&quot;。未配置 SDK
          时保留降级展示，应用须自行接入适配器和地图服务；示例不保存密钥或
          token。
        </p>
        <CMap
          aria-label="国际地图示例"
          value={location}
          onValueChange={setLocation}
          mapType="google"
          isInternational
          style={{ height: 300 }}
        />
        <p role="status" style={{ margin: 0 }}>
          {String(location.address ?? "")}
        </p>
      </CSpace>
    </CConfigProvider>
  );
}
