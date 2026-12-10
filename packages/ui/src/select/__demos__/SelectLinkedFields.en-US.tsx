import { useState } from "react";

const citiesByProvince: Record<string, string[]> = {
  Beijing: ["Haidian", "Chaoyang", "Changping"],
  Sichuan: ["Chengdu", "Mianyang", "Aba"],
  Guangdong: ["Guangzhou", "Shenzhen", "Shantou"],
};

export default function SelectLinkedFields() {
  const [province, setProvince] = useState("Sichuan");
  const [city, setCity] = useState("Chengdu");
  return (
    <CSpace>
      <CSelect aria-label="Province" style={{ width: 200 }} value={province} options={Object.keys(citiesByProvince)}
        onValueChange={next => {
          setProvince(typeof next === "string" ? next : "");
          setCity("");
        }} />
      <CSelect aria-label="City" style={{ width: 200 }} value={city} options={citiesByProvince[province] ?? []}
        onValueChange={next => setCity(typeof next === "string" ? next : "")} />
    </CSpace>
  );
}
