import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { Button } from "../button";
import type { SchedulerEvent } from "./core";

interface EventCardProps extends Pick<
  HTMLAttributes<HTMLDivElement>,
  "onPointerDown" | "onDragStart" | "onDragEnd"
> {
  event: SchedulerEvent;
  label: string;
  compact?: boolean;
  locked?: boolean;
  disabled?: boolean;
  selected?: boolean;
  handles?: ReactNode;
  children: ReactNode;
  onSelect(event: SchedulerEvent): void;
}

export function EventCard({
  event,
  label,
  compact,
  locked,
  disabled,
  selected,
  handles,
  children,
  onSelect,
  ...gestures
}: EventCardProps) {
  const pattern =
    event.backgroundPattern && event.backgroundPattern !== "solid"
      ? event.backgroundPattern
      : undefined;
  const style = {
    touchAction: "auto",
    "--c-scheduler-event-color": event.color,
    "--c-scheduler-event-accent-color": event.accentColor,
    "--c-scheduler-event-background-color": event.backgroundColor,
    "--c-scheduler-event-background-image":
      event.backgroundColor && !pattern
        ? `linear-gradient(${event.backgroundColor}, ${event.backgroundColor})`
        : undefined,
  } as CSSProperties;
  const classes = [
    "c-scheduler__event",
    compact && "c-scheduler__event--compact",
    selected && "c-scheduler__event--selected",
    (locked || event.readonly) && "c-scheduler__event--static",
    pattern && "c-scheduler__event--pattern-" + pattern,
  ];
  return (
    <div
      className={classes.filter(Boolean).join(" ")}
      draggable={false}
      style={style}
      {...gestures}
    >
      <Button
        variant="text"
        size="sm"
        elevation={false}
        ripple={false}
        disabled={disabled}
        className="c-scheduler__event-button"
        aria-label={label}
        aria-pressed={selected}
        onClick={() => onSelect(event)}
      >
        {event.milestone && <span aria-hidden="true">◆ </span>}
        {children}
      </Button>
      {handles}
    </div>
  );
}
