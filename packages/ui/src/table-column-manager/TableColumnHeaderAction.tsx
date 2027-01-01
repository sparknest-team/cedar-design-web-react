import { IconMore } from "@cedar-design/icons-react";
import { Menu } from "../menu";
import { useI18n } from "../locale/runtime";
import type { TableColumnData } from "../table/types";

const labels = {
  "insert-left":["向左插入列","Insert column to the left"],
  "insert-right":["向右插入列","Insert column to the right"],
  "freeze-left":["冻结到左侧","Freeze to the left"],
  "freeze-right":["冻结到右侧","Freeze to the right"],
  unfreeze:["取消冻结","Unfreeze column"],
  edit:["编辑列","Edit column"],
  delete:["删除列","Remove column"],
} as const;
export type HeaderActionKey = keyof typeof labels;
export const defaultHeaderActions = Object.keys(labels) as HeaderActionKey[];
export interface TableColumnManagerHeaderActionBindings {
  actions?: readonly HeaderActionKey[];
  onInsert: (side: "left" | "right") => void;
  onFreeze: (side: "left" | "right") => void;
  onUnfreeze: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
export function TableColumnHeaderAction({column, actions = defaultHeaderActions, onInsert, onFreeze, onUnfreeze, onEdit, onDelete}:
  TableColumnManagerHeaderActionBindings & {column?: TableColumnData}) {
  const {locale} = useI18n();
  const chinese = locale.startsWith("zh");
  const name = typeof column?.title === "string" ? column.title : column?.dataIndex;
  const options = actions.map(key => ({
    value:key, label:labels[key][chinese ? 0 : 1],
    disabled:key === "unfreeze" && !column?.fixed || key === "freeze-left" && column?.fixed === "left" ||
      key === "freeze-right" && column?.fixed === "right",
  }));
  if (!options.length) return null;
  return <span onClick={event => event.stopPropagation()}><Menu trigger="click" placement="bottom-end" options={options} onSelect={key => {
    switch (key) {
      case "insert-left": return onInsert("left");
      case "insert-right": return onInsert("right");
      case "freeze-left": return onFreeze("left");
      case "freeze-right": return onFreeze("right");
      case "unfreeze": return onUnfreeze();
      case "edit": return onEdit();
      case "delete": return onDelete();
    }
  }}>
    <span role="button" tabIndex={0} className="c-table-header-cell-action"
      aria-label={[name, chinese ? "列操作" : "Column actions"].filter(Boolean).join(" ")}
      ><IconMore /></span>
  </Menu></span>;
}
