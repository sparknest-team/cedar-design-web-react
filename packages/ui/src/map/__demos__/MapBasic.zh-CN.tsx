import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const beijing = {
  longitude: 116.397,
  latitude: 39.908,
  address: "北京示例位置",
};

const shanghai = {
  longitude: 121.4737,
  latitude: 31.2304,
  address: "上海示例位置",
};

export default function MapBasic() {
  const [location, setLocation] = useState<Record<string, unknown>>(beijing);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" style={{ width: "100%" }}>
        <p style={{ margin: 0 }}>
          未接入地图 SDK 时显示降级状态，不请求定位权限、不发送真实接口请求。按钮只演示本地位置模型。
        </p>
        <CSpace wrap>
          <CButton onClick={() => setLocation(shanghai)}>使用上海示例位置</CButton>
          <CButton onClick={() => setLocation(beijing)}>重置位置</CButton>
        </CSpace>
        <p role="status" style={{ margin: 0 }}>
          当前位置：{String(location.address ?? "")}（{String(location.longitude ?? "")},{" "}
          {String(location.latitude ?? "")}）
        </p>
        <CMap
          value={location}
          onValueChange={setLocation}
          mapType="amaps"
          style={{ height: 300 }}
        />
      </CSpace>
    </CConfigProvider>
  );
}
