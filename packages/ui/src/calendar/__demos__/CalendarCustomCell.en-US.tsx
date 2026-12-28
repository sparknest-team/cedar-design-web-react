import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const key = (year: number, month: number, date: number) => `${year}-${month}-${date}`;

export default function CalendarCustomCell() {
  const [value, setValue] = useState(() => new Date());
  const [items] = useState<Record<string, Array<{ label: string; color: string }>>>(() => {
    const today = new Date();
    const relativeKey = (offset: number) => {
      const next = new Date(today);
      next.setDate(next.getDate() + offset);
      return key(next.getFullYear(), next.getMonth() + 1, next.getDate());
    };
    return {
      [relativeKey(0)]: [
        { label: "Product review", color: "var(--c-primary-6)" },
        { label: "Release", color: "var(--c-success-6)" },
      ],
      [relativeKey(2)]: [{ label: "Customer follow-up", color: "var(--c-warning-6)" }],
      [relativeKey(5)]: [{ label: "Weekly team meeting", color: "var(--c-purple-6)" }],
    };
  });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCalendar
        value={value}
        onValueChange={setValue}
        renderCell={({ year, month, date }) => {
          const list = items[key(year, month, date)];
          if (!list) return null;
          return (
            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 6 }}>
              {list.map((item) => (
                <span
                  key={item.label}
                  style={{
                    overflow: "hidden",
                    color: "var(--c-sys-color-content-secondary)",
                    fontSize: 12,
                    lineHeight: "20px",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      width: 6,
                      height: 6,
                      marginRight: 6,
                      background: item.color,
                      borderRadius: "50%",
                    }}
                  />
                  {item.label}
                </span>
              ))}
            </div>
          );
        }}
      />
    </CConfigProvider>
  );
}
