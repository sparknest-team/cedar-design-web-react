"use client";
import { inertAttribute } from '../_utils/inert'
import { renderFeedbackContent } from '../_utils/render-feedback-content'
import { popupContainerProp } from "../_utils/popup-container-prop";
import { isDevelopment } from '../_utils/development'
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react'
import { useOverlayPhase } from '../overlay/phase'
import { useThemeScope } from '../theme-provider/ThemeProvider'
import { ContainerPortal, useHydrating } from '../_utils/ContainerPortal'
import { usePortalDirection } from '../config-provider/use-portal-direction'
import { useConfig } from '../config-provider/context'
import { useFeedbackSurface } from './useFeedbackSurface'
import { MessageIcon } from './MessageIcon'
import { useMessageTimer } from './useMessageTimer'

import { surfaceVariants } from '../_utils/surface-variants'

export const messageStatuses = ['default', 'primary', 'info', 'success', 'warning', 'danger'] as const
export const messagePositions = ['top', 'center', 'bottom'] as const
export const messageVariants = surfaceVariants
export type MessageStatus = typeof messageStatuses[number]
export type MessagePosition = typeof messagePositions[number]
export type MessageVariant = typeof messageVariants[number]
export type MessageContent = ReactNode | (() => ReactNode)
export interface MessageInstance { restartTimer(): void }
export interface MessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  ref?: Ref<MessageInstance>
  open?: boolean
  content?: MessageContent
  icon?: MessageContent
  action?: MessageContent
  status?: MessageStatus
  variant?: MessageVariant
  position?: MessagePosition
  duration?: number
  loading?: boolean
  overlay?: boolean
  overlayClass?: string
  overlayStyle?: CSSProperties
  showIcon?: boolean
  closable?: boolean
  pauseOnHover?: boolean
  resetOnUpdate?: boolean
  closeButtonAriaLabel?: string
  popupContainer?: string | HTMLElement | false
  onOpenChange?: (open: boolean) => void
  onOpen?: () => void
  onOpened?: () => void
  onClose?: () => void
  onClosed?: () => void
}
export const messageProps = {
  variant: { type: String, default: 'default', validator: (value: MessageVariant) => messageVariants.includes(value) }, status: { type: String, default: 'default', validator: (value: MessageStatus) => messageStatuses.includes(value) },
  position: { type: String, default: 'top', validator: (value: MessagePosition) => messagePositions.includes(value) }, content: [String,Number,Boolean,Object,Array,Function],
  icon: [String,Number,Boolean,Object,Array,Function], action: [String,Number,Boolean,Object,Array,Function],
  duration: { type: Number, default: 3000, validator: (value: number) => Number.isFinite(value) && value >= 0 }, open: Boolean, loading: Boolean, overlay: Boolean, overlayClass: String, overlayStyle: Object, showIcon: { type: Boolean, default: true },
  closable: Boolean, pauseOnHover: Boolean, resetOnUpdate: Boolean,
  closeButtonAriaLabel: { type: String, default: 'Close message' }, popupContainer: popupContainerProp,
} as const


export const MessageComponent = forwardRef<MessageInstance, MessageProps>(function MessageComponent({ open = false, content, children, icon, action, status = 'default',
  loading = false, overlay = false, overlayClass, overlayStyle, variant = 'default', position = 'top', duration = 3000, showIcon = true, closable = false, pauseOnHover = false,
  resetOnUpdate = false, closeButtonAriaLabel = 'Close message', popupContainer, onOpenChange, onOpen,
  onOpened, onClose, onClosed, className, style, dir, ...attrs }, ref) {
  const [surface, setSurface] = useState<HTMLDivElement | null>(null)
  const config = useConfig()
  const prefix = (config.prefixCls ?? "c") + "-message"
  const theme = useThemeScope()
  const hydrating = useHydrating()
  const [inlineHydration] = useState(hydrating && popupContainer === false)
  const [anchor, setAnchor] = useState<HTMLSpanElement | null>(null)
  const origin = inlineHydration && popupContainer === false ? surface?.parentElement ?? null : anchor
  const direction = usePortalDirection(origin, dir)
  const active = useRef(false)
  useLayoutEffect(() => {
    active.current = open
    return () => { active.current = false }
  }, [open])
  const requestClose = () => {
    if (active.current) onOpenChange?.(false)
  }
  const captureClick: MessageProps['onClickCapture'] = event => {
    if (!active.current && event.currentTarget.contains(event.target as Node)) {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    attrs.onClickCapture?.(event)
  }
  const { phase } = useOverlayPhase(open, surface, { onOpen, onOpened, onClose, onClosed }, 'fade-message', 'opacity', !hydrating)
  const timer = useMessageTimer({ open, duration, pauseOnHover, resetOnUpdate, close: requestClose }, surface)
  const level = useFeedbackSurface(surface, true, popupContainer !== false, timer.resumeUnlessHovered)
  useEffect(() => {
    if (isDevelopment && !messageProps.duration.validator(duration)) {
      console.warn('[Message] duration must be a finite nonnegative number:', duration)
    }
  }, [duration])
  useImperativeHandle(ref, () => ({ restartTimer: timer.restart }))
  const previous = useRef([content, children, icon, action, status, duration])
  useLayoutEffect(() => {
    const next = [content, children, icon, action, status, duration]
    if (next.some((value,index) => !Object.is(value,previous.current[index]))) timer.restart()
    previous.current = next
  })
  const body = <>
    {open && overlay && <div aria-hidden="true" className={[prefix+'-overlay',overlayClass].filter(Boolean).join(' ')}
      style={{ '--c-internal-message-z-index': level, ...overlayStyle } as CSSProperties}
      onPointerDown={event => event.stopPropagation()} onPointerUp={event => event.stopPropagation()}
      onClick={event => event.stopPropagation()} />}
    {phase !== 'closed' && <div {...theme} {...attrs} {...(!open ? inertAttribute : {})}
      aria-hidden={open ? attrs["aria-hidden"] : true} onClickCapture={captureClick} style={{ ...theme?.style, ...style, '--c-internal-message-z-index': level } as CSSProperties} ref={setSurface} dir={origin ? direction : dir ?? config.dir} role="alert"
      className={[prefix, prefix+'--variant-'+variant, prefix+'--status-'+status, prefix+'-'+status, closable && prefix+'-closable',
        popupContainer !== false && prefix+'-standalone', popupContainer !== false && prefix+'-standalone-'+position, className].filter(Boolean).join(' ')}>
      {showIcon && <span className={prefix+'-icon'}>
        {icon || icon === 0 ? renderFeedbackContent(icon) : <MessageIcon name={loading ? 'loading' : status === 'default' || status === 'primary' ? 'info' : status}/>}
      </span>}
      <span className={prefix+'-content'}>{children ?? renderFeedbackContent(content)}</span>
      {(action || action === 0) && <span className={prefix+'-action'}>{renderFeedbackContent(action)}</span>}
      {closable && <button type="button" className={prefix+'-close-btn'} aria-label={closeButtonAriaLabel} onClick={requestClose}>
        <span className={(config.prefixCls ?? 'c')+'-icon-hover '+prefix+'-icon-hover'}><MessageIcon name="close"/></span>
      </button>}
    </div>}
  </>
  if (inlineHydration && popupContainer === false) return body
  return <ContainerPortal popupContainer={popupContainer} onAnchorChange={setAnchor}>{body}</ContainerPortal>
})
