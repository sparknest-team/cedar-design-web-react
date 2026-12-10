import type { TransferItem, TransferTargetItem, TransferValue } from "./types";

export function transferLists(data:readonly TransferItem[],target:readonly TransferTargetItem[],showSelected:boolean) {
  const byKey=new Map(data.map(item=>[item.value,item]));
  const state=new Map(target.map(item=>[item.value,item]));
  const source=data.filter(item=>showSelected || !state.has(item.value)).map(item=>{
    const selected=state.get(item.value);
    return selected ? {...item,label:selected.label ?? item.label,fixed:selected.fixed} : item;
  });
  const selected=target.map(item=>{
    const option=byKey.get(item.value);
    return {...option,value:item.value,label:item.label ?? option?.label ?? String(item.value),fixed:item.fixed};
  });
  return {source,selected,byKey,state};
}
export function orderTargets(items:TransferTargetItem[]) {
  return [...items.filter(i=>i.fixed==="left"),...items.filter(i=>!i.fixed),...items.filter(i=>i.fixed==="right")];
}
export function updateSelection(keys:readonly TransferValue[],lists:ReturnType<typeof transferLists>) {
  return orderTargets(Array.from(new Set(keys),value=>{
    const current=lists.state.get(value);
    if(current)return {...current};
    const fixed=lists.byKey.get(value)?.fixed;
    return fixed ? {value,fixed} : {value};
  }));
}

export function freezeTarget(items:readonly TransferTargetItem[],value:TransferValue,fixed?:TransferTargetItem["fixed"]) {
  const current=items.find(item=>item.value===value);
  if(!current || current.fixed===fixed)return;
  const changed={...current,fixed};
  if(!fixed)delete changed.fixed;
  const remaining=items.filter(item=>item.value!==value);
  const left=remaining.filter(item=>item.fixed==="left");
  const middle=remaining.filter(item=>!item.fixed);
  const right=remaining.filter(item=>item.fixed==="right");
  if(fixed==="left")left.push(changed);
  else if(fixed==="right")right.unshift(changed);
  else if(current.fixed==="left")middle.unshift(changed);
  else middle.push(changed);
  return [...left,...middle,...right].map(item=>({...item}));
}

/** Reorder visible slots while retaining targets outside the current filter. */
export function reorderTargets(target:readonly TransferTargetItem[],visible:readonly TransferItem[],from:TransferValue,to:TransferValue) {
  const oldIndex=visible.findIndex(item=>item.value===from),newIndex=visible.findIndex(item=>item.value===to);
  if(oldIndex<0 || newIndex<0 || oldIndex===newIndex)return;
  const moved=[...visible];
  const [row]=moved.splice(oldIndex,1);
  moved.splice(newIndex,0,row);
  const visibleKeys=new Set(visible.map(item=>item.value));
  const byKey=new Map(target.map(item=>[item.value,item]));
  let index=0;
  return target.map(current=>{
    if(!visibleKeys.has(current.value))return {...current};
    const item={...byKey.get(moved[index++].value)!};
    if(item.value===from) {
      if(visible[newIndex].fixed)item.fixed=visible[newIndex].fixed;
      else delete item.fixed;
    }
    return item;
  });
}
