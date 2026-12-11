import type { NavMenuFieldNames, NavMenuKey, NavMenuNode, NavMenuOption } from './types'
/** Data-first tree/path indexing, inspired by Naive UI Menu's TreeMate usage.
 * No component registration or cross-library runtime dependency is required. */
export function createNavMenuTree(options: NavMenuOption[], fields: NavMenuFieldNames = {}) {
  const names = { key: 'key', label: 'label', children: 'children', disabled: 'disabled', ...fields }
  const byKey = new Map<NavMenuKey, NavMenuNode>()
  function visit(list: NavMenuOption[], parent?: NavMenuNode, level = 0): NavMenuNode[] {
    return list.filter(option => option.show !== false).map((option, index) => {
      const type = option.type ?? 'item'
      const rawKey = option[names.key]
      if (type === 'item' && typeof rawKey !== 'string' && typeof rawKey !== 'number') throw new Error('NavMenu options require a string or number key')
      const key = (rawKey ?? `__nav_${parent?.key ?? 'root'}_${type}_${index}`) as NavMenuKey
      if (byKey.has(key)) throw new Error(`NavMenu duplicate key: ${key}`)
      const node: NavMenuNode = { key, option, parent, level, type, disabled: !!parent?.disabled || !!option[names.disabled], children: [] }
      byKey.set(key, node)
      const children = option[names.children]
      if (Array.isArray(children)) node.children = visit(children, node, level + (type === 'group' ? 0 : 1))
      return node
    })
  }
  const roots = visit(options)
  const ancestors = (key: NavMenuKey | null | undefined) => {
    const result: NavMenuNode[] = []
    let node = key == null ? undefined : byKey.get(key)?.parent
    while (node) { if (node.type === 'item') result.unshift(node); node = node.parent }
    return result
  }
  return { roots, byKey, names, ancestors }
}

/** The overflow branch exists only in the rendered tree. Keep every caller-owned option intact. */
export function withNavMenuOverflow(source: ReturnType<typeof createNavMenuTree>, count: number, label: string) {
  let key = '__nav_more'
  while (source.byKey.has(key)) key += '_'
  const more: NavMenuNode = {
    key, option: { [source.names.label]: label }, children: [], level: 0, disabled: false, type: 'item',
  }
  if (count >= source.roots.length) return { tree: source, more }
  const byKey = new Map(source.byKey)
  function move(node: NavMenuNode, parent: NavMenuNode): NavMenuNode {
    const copy = { ...node, parent }
    byKey.set(copy.key, copy)
    copy.children = node.children.map(child => move(child, copy))
    return copy
  }
  more.children = source.roots.slice(count).map(node => move(node, more))
  byKey.set(key, more)
  const ancestors = (value: NavMenuKey | null | undefined) => {
    const path = source.ancestors(value)
    if (value != null && byKey.get(value) !== source.byKey.get(value) && value !== key) path.unshift(more)
    return path.map(node => byKey.get(node.key)!)
  }
  return { more, tree: { ...source, byKey, ancestors, roots: [...source.roots.slice(0,count),more] } }
}
