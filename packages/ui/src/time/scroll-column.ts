const scrollTasks = new WeakMap<HTMLElement, () => void>()

export function scrollTo(element: HTMLElement, target: number | (() => number), duration: number) {
  scrollTasks.get(element)?.()
  const view = element.ownerDocument.defaultView
  let active = true
  let frame: { id?: number } | undefined
  const current = () => active && scrollTasks.get(element) === cancel
  const cancel = () => {
    active = false
    if (frame?.id !== undefined) view?.cancelAnimationFrame(frame.id)
    frame = undefined
    if (scrollTasks.get(element) === cancel) scrollTasks.delete(element)
  }
  scrollTasks.set(element, cancel)
  const to = typeof target === 'function' ? target() : target
  if (!current()) return cancel
  const reduced = () => view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  const finish = () => {
    if (!current()) return
    element.scrollTop = to
    if (current()) cancel()
  }
  if (!view || !Number.isFinite(duration) || duration <= 0 || reduced()) {
    finish()
    return cancel
  }

  let startedAt: number | undefined
  let from = 0
  const schedule = () => {
    if (!current()) return
    const ticket: { id?: number } = {}
    frame = ticket
    ticket.id = view.requestAnimationFrame((time) => {
      if (!current() || frame !== ticket) return
      frame = undefined
      const shouldReduce = reduced()
      if (!current()) return
      if (shouldReduce) { finish(); return }
      if (startedAt === undefined) {
        startedAt = time
        from = element.scrollTop
      }
      if (!current()) return
      const progress = Math.min(1, Math.max(0, (time - startedAt) / duration))
      element.scrollTop = from + (to - from) * progress
      if (!current()) return
      if (progress === 1) cancel()
      else schedule()
    })
    if (!current()) view.cancelAnimationFrame(ticket.id)
  }
  schedule()
  return cancel
}


export function scrollTimeOption(column: HTMLElement, option: HTMLElement, centered: boolean, duration = 0) {
  return scrollTo(column, () => option.offsetTop - (centered ? (column.clientHeight - option.offsetHeight) / 2 : 0),
    centered ? 0 : duration)
}

export function alignTimeOption(column: HTMLElement, option: HTMLElement, centered: boolean, duration = 0) {
  let cancel = scrollTimeOption(column, option, centered, duration)
  const stop = observeTimeColumnLayout(column, option, () => {
    cancel()
    cancel = scrollTimeOption(column, option, centered)
  })
  return () => { stop(); cancel() }
}

export function observeTimeColumnLayout(column: HTMLElement, option: HTMLElement, align: () => void) {
  const Observer = column.ownerDocument.defaultView?.ResizeObserver
  if (!Observer) return () => {}
  let active = true
  let measurable = column.clientHeight > 0
  const observer = new Observer(() => {
    if (!active || !column.contains(option)) return
    const visible = column.clientHeight > 0
    if (!measurable && visible) align()
    measurable = visible
  })
  observer.observe(column)
  return () => { active = false; observer.disconnect() }
}
