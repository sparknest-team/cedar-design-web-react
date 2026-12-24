import { useState } from "react";

type Model = number | null | undefined;

export default function ControlledEvents() {
  const [value, setValue] = useState<Model>(1);
  const [logs, setLogs] = useState<string[]>([]);
  function log(name: string, next?: Model) {
    setLogs((items) =>
      [name + ": " + String(next ?? "Empty value"), ...items].slice(0, 6),
    );
  }
  const column = { display: "flex", flexDirection: "column" as const, gap: 12 };
  return (
    <div style={column}>
      <label style={column}>
        Parent accepts updates
        <CInputNumber
          value={value}
          clearable
          modelEvent="input"
          onInput={(next) => log("input", next)}
          onValueChange={(next) => {
            setValue(next);
            log("update", next);
          }}
          onCommit={(next) => log("change", next)}
          onClear={() => log("clear")}
        />
      </label>
      <label style={column}>
        Fixed controlled value; parent rejects updates
        <CInputNumber
          value={5}
          onValueChange={(next) => log("rejected", next)}
        />
      </label>
      <p>
        The second input accepts a draft. After submission it resets to 5.
        External updates do not trigger user change.
      </p>
      <ol aria-live="polite">
        {logs.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ol>
    </div>
  );
}
