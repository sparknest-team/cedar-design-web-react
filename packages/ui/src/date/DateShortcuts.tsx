import { Button } from "../button";
import type {
  DateShortcut,
  DateShortcutsPosition,
} from "./use-date-panel-tools";
interface ShortcutProps {
  shortcuts: readonly DateShortcut[];
  position: DateShortcutsPosition;
  blocked?: boolean;
  onChoose: (shortcut: DateShortcut) => void;
  onPreview: (shortcut?: DateShortcut, pointerLeave?: boolean) => void;
}
export function DateShortcuts({
  shortcuts,
  position,
  blocked,
  onChoose,
  onPreview,
}: ShortcutProps) {
  return (
    <div className={"c-date-shortcuts c-date-shortcuts--" + position}>
      {shortcuts.map((shortcut, i) => {
        const Label = shortcut.label;
        return (
          <Button
            key={i}
            variant={position === "bottom" ? "tonal" : "text"}
            size={position === "bottom" ? "xs" : undefined}
            disabled={blocked || shortcut.disabled}
            onClick={() => onChoose(shortcut)}
            onMouseEnter={() => onPreview(shortcut)}
            onMouseLeave={() => onPreview(undefined, true)}
            onFocus={() => onPreview(shortcut)}
            onBlur={() => onPreview()}
          >
            {typeof Label === "function" ? <Label /> : Label}
          </Button>
        );
      })}
    </div>
  );
}
