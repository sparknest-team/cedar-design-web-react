import type { HTMLAttributes, ReactNode } from 'react'

export type NavMenuKey = string | number
export type NavMenuMode = 'vertical' | 'horizontal'
export interface NavMenuRenderContext {
  option: NavMenuOption
  /** 当前普通节点自身匹配主值；不包含祖先路径、展开或焦点状态。 */
  active: boolean
  expanded: boolean
  level: number
}
export type NavMenuContent = ReactNode | ((context: NavMenuRenderContext) => ReactNode)
export interface NavMenuOption {
  key?: NavMenuKey
  type?: 'item' | 'group' | 'divider'
  label?: NavMenuContent
  icon?: NavMenuContent
  extra?: NavMenuContent
  children?: NavMenuOption[]
  disabled?: boolean
  show?: boolean
  props?: HTMLAttributes<HTMLDivElement>
  [key: string]: unknown
}
export interface NavMenuFieldNames {
  key?: string
  label?: string
  children?: string
  disabled?: string
}
export interface NavMenuNode {
  key: NavMenuKey
  option: NavMenuOption
  children: NavMenuNode[]
  parent?: NavMenuNode
  level: number
  disabled: boolean
  type: 'item' | 'group' | 'divider'
}


export type NavMenuPopupLayout = 'dropdown' | 'full-width' | 'full-height' | 'full'
export interface NavMenuExposed {
  resize():void;
  close():void;
  setActiveItem(key:NavMenuKey|null):void;
  showOption(key?:NavMenuKey | null):void;
  scrollTo(key?:NavMenuKey | null):Promise<void>;
  setCollapsed(collapsed:boolean):void;
}
