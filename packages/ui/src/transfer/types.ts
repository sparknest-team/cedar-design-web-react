import type { ReactNode } from "react";
export type TransferValue = string | number;
export type TransferFixed = "left" | "right";
export type TransferTargetOperation = "remove" | "menu";
export interface TransferTargetItem { value: TransferValue; label?: string; fixed?: TransferFixed }
export interface TransferItem extends TransferTargetItem {
  label: string;
  disabled?: boolean;
  required?: boolean;
  group?: string;
  tip?: string | (()=>ReactNode);
}
export interface TransferTargetAction {
  key: string;
  label: string;
  danger?: boolean;
  disabled?: boolean | ((item:TransferItem)=>boolean);
}
export type TransferSide = "source" | "target";
export type TransferFilter = (search:string,item:TransferItem,type:TransferSide)=>boolean;
