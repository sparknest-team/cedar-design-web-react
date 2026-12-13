"use client";
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { Fragment, memo, useState, type ComponentType, type CSSProperties, type PropsWithChildren } from 'react'
import { useConfig } from '../config-provider/context'
import { createRoot, type Root } from 'react-dom/client'
import { registerVisualSurface } from '../card/floating'
import { usePopupZIndex } from '../context/z-index'
import { useOverlayPhase } from '../overlay/phase'
import { NotificationSurface, type NotificationProps, type NotificationStatus, type NotificationContent } from './Notification'

export type NotificationPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
export interface NotificationConfig extends Omit<NotificationProps, 'ref' | 'onClose' | 'id' | 'status'> {
  content: NotificationContent
  contextWrapper?: ComponentType<PropsWithChildren>
  position?: NotificationPosition
  id?: string
  onClose?: (id: string | number) => void
}
export interface NotificationReturn { close(): void }

interface Item {
  key: number
  id: string
  props: NotificationProps
  callback?: NotificationConfig['onClose']
  open: boolean
  mounted: boolean
}
interface Queue {
  contextWrapper?: ComponentType<PropsWithChildren>
  position: NotificationPosition
  host: HTMLElement
  root: Root
  items: Map<number, Item>
  ids: Map<string, Item>
}
const queues = new Map<NotificationPosition, Queue>()
let sequence = 0

function redraw(queue: Queue) {
  if (queue.items.size) {
    const Wrapper = queue.contextWrapper ?? Fragment
    queue.root.render(<Wrapper><NotificationList queue={queue}/></Wrapper>)
  } else if (queues.get(queue.position) === queue) {
    queues.delete(queue.position)
    queue.host.remove()
    queueMicrotask(() => queue.root.unmount())
  }
}
function removeItem(queue: Queue, item: Item, notify: boolean) {
  if (queue.ids.get(item.id) !== item) return
  queue.ids.delete(item.id)
  item.open = false
  if (!item.mounted) queue.items.delete(item.key)
  redraw(queue)
  if (notify && item.callback) {
    const view = queue.host.ownerDocument.defaultView
    // Preserve synchronous errors and report rejected results through the owner window.
    void Promise.resolve(item.callback(item.id)).catch(error => {
      if (typeof view?.reportError === 'function') view.reportError(error)
      else console.error(error)
    })
  }
}

function bindItem(item: Item) {
  item.mounted = true
  return () => { item.mounted = false }
}

const Row = memo(function Row({ queue, item, open, props }: {
  queue: Queue; item: Item; open: boolean; props: NotificationProps
}) {
  const [node, setNode] = useState<HTMLLIElement | null>(null)
  useLayoutEffect(() => bindItem(item), [item])
  useOverlayPhase(open, node, { onClosed: () => {
    queue.items.delete(item.key)
    redraw(queue)
  } }, queue.position.endsWith('right') ? 'slide-right-notification' : 'slide-left-notification', open ? 'transform' : 'opacity')
  return <NotificationSurface {...props} ref={setNode} open={open} onClose={() => removeItem(queue,item,true)} />
})
function NotificationList({ queue }: { queue: Queue }) {
  const [node,setNode] = useState<HTMLUListElement | null>(null)
  const level = usePopupZIndex(true)
  const prefix = (useConfig().prefixCls ?? 'c') + '-notification-list'
  useLayoutEffect(() => {
    if (!node) return
    const owner = node.ownerDocument
    const renderedLevel = Number.parseInt(owner.defaultView?.getComputedStyle(node).zIndex ?? '', 10)
    return registerVisualSurface(owner, Symbol('notification'), {
      node, ancestors: [], positioned: true, receivesInput: () => false,
      zIndex: Number.isFinite(renderedLevel) ? renderedLevel : level,
    })
  }, [node,level])
  return <ul ref={setNode} className={prefix+' '+prefix+'-'+queue.position} style={{ '--c-internal-notification-z-index': level } as CSSProperties}>
    {[...queue.items.values()].map(item => <Row key={item.key} queue={queue} item={item} open={item.open} props={item.props}/>)}
  </ul>
}
function show(status: NotificationStatus, input: string | NotificationConfig): NotificationReturn {
  if (typeof document === 'undefined' || !document.body) return { close() {} }
  const { position = 'top-right', id, onClose, contextWrapper, ...props } = typeof input === 'string' ? { content: input } : input
  let queue = queues.get(position)
  if (!queue) {
    const host = document.createElement('div')
    document.body.appendChild(host)
    queue = { position, host, contextWrapper, root: createRoot(host), items: new Map(), ids: new Map() }
    queues.set(position,queue)
  }
  let name = id
  if (name == null) do { name = '__arco_notification_'+ ++sequence } while (queue.ids.has(name))
  let item = queue.ids.get(name)
  if (item) {
    item.props = { ...item.props, ...props, status, resetOnUpdate: props.duration !== undefined }
    if (typeof input !== 'string' && 'onClose' in input) item.callback = onClose
  } else {
    item = { key: ++sequence, id: name, props: { ...props, status }, callback: onClose, open: true, mounted: false }
    queue.ids.set(name,item)
    queue.items.set(item.key,item)
  }
  redraw(queue)
  return { close: () => removeItem(queue,item,true) }
}
export const Notification = {
  default: (config: string | NotificationConfig) => show('default',config),
  info: (config: string | NotificationConfig) => show('info',config),
  success: (config: string | NotificationConfig) => show('success',config),
  warning: (config: string | NotificationConfig) => show('warning',config),
  error: (config: string | NotificationConfig) => show('danger',config),
  remove(id: string) {
    const matching = [...queues.values()].flatMap(queue => {
      const item = queue.ids.get(id)
      return item ? [{queue,item}] : []
    })
    for (const {queue,item} of matching) removeItem(queue,item,true)
  },
  clear(position?: NotificationPosition) {
    for (const queue of [...queues.values()]) if (!position || queue.position === position)
      for (const item of [...queue.ids.values()]) removeItem(queue,item,false)
  },
}
export type NotificationMethod = typeof Notification
