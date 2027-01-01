import {useId} from "react";
import {Checkbox, CheckboxGroup} from "../checkbox";
import Input from "../input";
import Dialog from "../dialog";
import {useI18n} from "../locale/runtime";
import type {ColumnEditInput} from "./utils";

export interface ColumnActionDialogsProps {
  insert: {side:"left" | "right"; selected:string[]} | null;
  candidates: {dataIndex:string; title:string; disabled?:boolean}[];
  edit: ColumnEditInput | null;
  select: (keys:string[]) => void;
  changeEdit: (edit:ColumnEditInput) => void;
  closeInsert: () => void;
  closeEdit: () => void;
  confirmInsert: () => void;
  confirmEdit: () => void;
}

export function ColumnActionDialogs(props: ColumnActionDialogsProps) {
  const zh = useI18n().locale.startsWith("zh");
  const {insert, edit} = props;
  const id = useId();
  return <>
    {insert && <Dialog open width={480} title={insert.side === "left"
      ? (zh ? "向左插入列" : "Insert columns to the left")
      : (zh ? "向右插入列" : "Insert columns to the right")}
      onOpenChange={open => {if (!open) props.closeInsert();}} onConfirm={props.confirmInsert}>
      {!props.candidates.length && <p>{zh ? "没有可插入的列" : "No columns available"}</p>}
      {!!props.candidates.length && <CheckboxGroup orientation="vertical" value={insert.selected}
        onChange={keys => props.select((keys ?? []).filter((key): key is string => typeof key === "string"))}>
        {props.candidates.map(({dataIndex,title,disabled}) =>
          <Checkbox key={dataIndex} value={dataIndex} disabled={disabled}>{title}</Checkbox>)}
      </CheckboxGroup>}
    </Dialog>}
    {edit && <Dialog open width={480} title={zh ? "编辑列" : "Edit column"}
      onOpenChange={open => {if (!open) props.closeEdit();}} onConfirm={props.confirmEdit}>
      <label htmlFor={id + "-group"}>{zh ? "一级分组标题" : "Column group"}</label>
      <Input id={id + "-group"} clearable value={edit.groupTitle} placeholder={zh ? "留空表示不分组" : "Leave empty to ungroup"}
        onChange={value => props.changeEdit({...edit,groupTitle:value ?? ""})}/>
      <p>{zh ? "相邻列的一级标题相同时会自动合并为同一分组" : "Adjacent columns with the same group title are grouped together."}</p>
      <label htmlFor={id + "-title"}>{zh ? "列名称" : "Column name"}</label>
      <Input id={id + "-title"} value={edit.columnTitle ?? ""} onChange={value => props.changeEdit({...edit,columnTitle:value ?? ""})}/>
    </Dialog>}
  </>;
}
