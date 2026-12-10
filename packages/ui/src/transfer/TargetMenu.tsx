import { IconMore } from "@cedar-design/icons-react/icon-more";
import { useConfig } from "../config-provider/context";
import { Menu } from "../menu";
import type { TransferFixed, TransferItem, TransferTargetAction } from "./types";

interface Props {
  popupClass?:string;
  item:TransferItem;
  english:boolean;
  actions:readonly TransferTargetAction[];
  label:string;
  rename():void;
  freeze(side?:TransferFixed):void;
  remove():void;
  run(action:TransferTargetAction):void;
}
export function TargetMenu({popupClass,item,english,actions,label,rename,freeze,remove,run}:Props) {
  const base = (useConfig().prefixCls ?? "c") + "-transfer-list-item-operation";
  const commands=[
    {label:english?"Rename":"重命名",execute:rename},
    {label:english?"Freeze left":"冻结到左侧",disabled:item.fixed==="left",execute:()=>freeze("left")},
    {label:english?"Freeze right":"冻结到右侧",disabled:item.fixed==="right",execute:()=>freeze("right")},
    {label:english?"Unfreeze":"取消冻结",disabled:!item.fixed,execute:()=>freeze()},
    ...actions.map(action=>({label:action.label,danger:action.danger,
      disabled:typeof action.disabled==="function"?action.disabled(item):action.disabled,execute:()=>run(action)})),
    {label:english?"Remove":"删除",danger:true,disabled:item.required,execute:remove},
  ];
  return <Menu popupClass={popupClass} options={commands.map((command,index)=>({value:index,disabled:command.disabled,
    label:<span className={"danger" in command && command.danger?base+"-danger":undefined}>{command.label}</span>}))}
    onSelect={index=>{const command=commands[Number(index)];if(command && !command.disabled)command.execute();}}>
    <button type="button" className={base+"-btn"} aria-label={label}><IconMore /></button>
  </Menu>;
}
