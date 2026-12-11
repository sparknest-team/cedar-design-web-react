import {createContext} from "react";
import type {NavMenuKey} from "./types";
import type {NavMenuProps} from "./NavMenu";

export interface ItemGroup extends Pick<NavMenuProps,"size"|"disabled"|"popupClass"|"popupContainer"> {
  active:NavMenuKey|null;
  select(name:NavMenuKey|null):void;
  register(id:symbol,name:NavMenuKey|undefined,close:(restore:boolean)=>void):()=>void;
  activate(id?:symbol,restore?:boolean):boolean;
}
export const ItemContext=createContext<ItemGroup|null>(null);
