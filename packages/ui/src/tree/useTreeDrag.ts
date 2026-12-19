import { useRef, useState, type DragEvent as ReactDragEvent } from "react";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import type { Row, TreeNodeData, TreeNodeValue } from "./model";

export type TreeDropPosition = -1 | 0 | 1;
export interface TreeDragProps {
  draggable?: boolean;
  allowDrop?: (target: { dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => boolean;
  onDrop?: (info: { e: DragEvent; dragNode: TreeNodeData; dropNode: TreeNodeData; dropPosition: TreeDropPosition }) => void;
  onDragStart?: (e: DragEvent, node: TreeNodeData) => void;
  onDragEnd?: (e: DragEvent, node: TreeNodeData) => void;
  onDragOver?: (e: DragEvent, node: TreeNodeData) => void;
  onDragLeave?: (e: DragEvent, node: TreeNodeData) => void;
}

function position(event: ReactDragEvent<HTMLElement>): TreeDropPosition {
  const { top, height } = event.currentTarget.getBoundingClientRect();
  const offset = event.clientY - top;
  if (offset < height / 4) return -1;
  return offset < height * 0.75 ? 0 : 1;
}

export function useTreeDrag(rows: Map<TreeNodeValue, Row>, base: string, props: TreeDragProps) {
  const [source, setSource] = useState<Row>();
  const [hover, setHover] = useState<{ data: TreeNodeData; position: TreeDropPosition }>();
  const session = useRef<{ row: Row } | undefined>(undefined);
  const enabled = (row: Row) => row.data.draggable ?? props.draggable ?? false;
  const currentTree = useRef<{ rows: typeof rows; draggable: boolean | undefined } | undefined>(undefined);
  useLayoutEffect(() => {
    currentTree.current = { rows, draggable: props.draggable };
    const dragged = session.current?.row;
    if (dragged && (rows.get(dragged.key)?.data !== dragged.data ||
      !(dragged.data.draggable ?? props.draggable ?? false))) {
      session.current = undefined;
    }
    return () => { currentTree.current = undefined; };
  }, [rows, props.draggable]);
  function clear() {
    setSource(undefined);
    setHover(undefined);
  }
  if (source && (rows.get(source.key)?.data !== source.data || !enabled(source))) clear();

  function canDropOn(dragged: Row, target: Row) {
    const current = currentTree.current;
    if (!current || dragged.key === target.key) return false;
    const liveSource = current.rows.get(dragged.key);
    const liveTarget = current.rows.get(target.key);
    return liveSource?.data === dragged.data && liveTarget?.data === target.data &&
      (liveSource.data.draggable ?? current.draggable ?? false) &&
      (liveTarget.data.draggable ?? current.draggable ?? false) && !liveTarget.parents.includes(dragged.key);
  }
  function accepts(dragged: Row, target: Row, dropPosition: TreeDropPosition) {
    if (!canDropOn(dragged, target)) return false;
    if (!props.allowDrop) return true;
    // The callback can synchronously replace or move either node.
    return (props.allowDrop({ dropNode: target.data, dropPosition }) ?? true) && canDropOn(dragged, target);
  }
  function title(row: Row) {
    if (!enabled(row)) return {};
    return {
      draggable: true,
      onDragStart(event: ReactDragEvent<HTMLElement>) {
        if (!eventOriginatesWithin(event)) return;
        event.stopPropagation();
        session.current = { row };
        setSource(row);
        setHover(undefined);
        try {
          event.dataTransfer?.setData("text/plain", "");
        } catch {
          // The tree tracks the source locally when the browser restricts the payload.
        }
        props.onDragStart?.(event.nativeEvent, row.data);
      },
      onDragOver(event: ReactDragEvent<HTMLElement>) {
        if (!eventOriginatesWithin(event)) return;
        event.stopPropagation();
        const next = position(event);
        const active = session.current;
        if (active && accepts(active.row, row, next) && session.current === active) {
          event.preventDefault();
          if (hover?.data !== row.data || hover.position !== next) setHover({ data: row.data, position: next });
        } else setHover(undefined);
        props.onDragOver?.(event.nativeEvent, row.data);
      },
      onDragLeave(event: ReactDragEvent<HTMLElement>) {
        if (!eventOriginatesWithin(event)) return;
        event.stopPropagation();
        if (hover?.data === row.data) setHover(undefined);
        props.onDragLeave?.(event.nativeEvent, row.data);
      },
      onDrop(event: ReactDragEvent<HTMLElement>) {
        if (!eventOriginatesWithin(event)) return;
        event.stopPropagation();
        const next = position(event);
        setHover(undefined);
        const active = session.current;
        if (!active || !accepts(active.row, row, next) || session.current !== active) return;
        event.preventDefault();
        session.current = undefined;
        setSource(undefined);
        props.onDrop?.({ e: event.nativeEvent, dragNode: active.row.data, dropNode: row.data, dropPosition: next });
      },
      onDragEnd(event: ReactDragEvent<HTMLElement>) {
        if (!eventOriginatesWithin(event)) return;
        event.stopPropagation();
        if (session.current?.row.data === row.data) {
          session.current = undefined;
          clear();
        }
        props.onDragEnd?.(event.nativeEvent, row.data);
      },
    };
  }
  function titleClass(row: Row) {
    if (!enabled(row)) return "";
    const classes = [`${base}-node-title-draggable`];
    if (source?.data === row.data) classes.push(`${base}-node-title-dragging`);
    if (hover?.data === row.data) {
      const suffix = hover.position === 0 ? "highlight" : hover.position < 0 ? "gap-top" : "gap-bottom";
      classes.push(`${base}-node-title-` + suffix);
    }
    return classes.join(" ");
  }
  return { enabled, title, titleClass };
}
