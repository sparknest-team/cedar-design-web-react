import { afterEach, expect, test } from 'vitest'
import { alignTimeOption, scrollTimeOption, scrollTo } from '../scroll-column'

const cleanups: Array<() => void> = []
let clock = 0
afterEach(() => { cleanups.splice(0).reverse().forEach((cleanup) => cleanup()) })

function replace(target: object, key: string, value: unknown) {
  const descriptor = Object.getOwnPropertyDescriptor(target, key)
  Object.defineProperty(target, key, { configurable: true, writable: true, value })
  cleanups.push(() => {
    if (descriptor) Object.defineProperty(target, key, descriptor)
    else Reflect.deleteProperty(target, key)
  })
}

function frameQueue(target: object) {
  const pending = new Map<number, FrameRequestCallback>()
  const all = new Map<number, FrameRequestCallback>()
  let sequence = 0
  replace(target, 'requestAnimationFrame', (callback: FrameRequestCallback) => {
    pending.set(++sequence, callback); all.set(sequence, callback); return sequence
  })
  replace(target, 'cancelAnimationFrame', (id: number) => { pending.delete(id) })
  return { pending, all, run(time: number) {
    const first = pending.entries().next().value
    expect(first, 'expected a controlled frame').toBeDefined()
    const [id, callback] = first!
    pending.delete(id); clock = time; callback(time)
  } }
}

function fixture(iframe = false) {
  clock = 0
  replace(Date, 'now', () => clock)
  const frame = iframe ? document.createElement('iframe') : undefined
  if (frame) { document.body.appendChild(frame); cleanups.push(() => frame.remove()) }
  const doc = frame?.contentDocument ?? document
  const view = doc.defaultView!
  const element = doc.createElement('div')
  doc.body.appendChild(element); cleanups.push(() => element.remove())
  const owner = frameQueue(view)
  const global = (globalThis as unknown) === view ? owner : frameQueue(globalThis)
  replace(view.performance, 'now', () => clock)
  let reduced = false
  replace(view, 'matchMedia', () => ({ matches: reduced }))
  return {
    element, owner, global, reduce: () => { reduced = true },
    run(time: number) { (global.pending.size ? global : owner).run(time) },
    pending: () => owner.pending.size + (owner === global ? 0 : global.pending.size),
  }
}

for (const duration of [0, -1, NaN, Infinity]) {
  test(`nonpositive/nonfinite duration ${duration} targets immediately without frames`, () => {
    const f = fixture(); scrollTo(f.element, 200, duration)
    expect(f.element.scrollTop).toBe(200)
    expect(f.pending()).toBe(0)
  })
}

test('normal100ms scroll retains linear midpoint and endpoint', () => {
  const f = fixture(); scrollTo(f.element, 200, 100)
  f.run(0); f.run(50); expect(f.element.scrollTop).toBe(100)
  f.run(100); expect(f.element.scrollTop).toBe(200)
})

test('replacement rejects an already-started old tween callback', () => {
  const f = fixture(); scrollTo(f.element, 200, 100); f.run(0)
  const old = [...f.owner.pending.values(), ...f.global.pending.values()]
  scrollTo(f.element, 400, 0)
  clock = 50; old.forEach((callback) => callback(50))
  expect(f.element.scrollTop).toBe(400)
  expect(f.pending()).toBe(0)
})

test('replayed entry frame cannot fork another animation', () => {
  const f = fixture(); scrollTo(f.element, 200, 100)
  const entry = [...f.owner.pending.values(), ...f.global.pending.values()][0]
  f.run(0); entry(0)
  expect(f.pending()).toBe(1)
})

test('iframe target uses its actual owner RAF', () => {
  const f = fixture(true); scrollTo(f.element, 200, 100)
  expect(f.owner.pending.size).toBe(1)
  expect(f.global.pending.size).toBe(0)
})

test('initial owner reduced motion targets without interpolation', () => {
  const f = fixture(); f.reduce(); scrollTo(f.element, 200, 100)
  expect(f.element.scrollTop).toBe(200)
  expect(f.pending()).toBe(0)
})

test('dynamic owner reduced motion finishes on the next frame', () => {
  const f = fixture(); scrollTo(f.element, 200, 100); f.run(0); f.reduce(); f.run(50)
  expect(f.element.scrollTop).toBe(200)
  expect(f.pending()).toBe(0)
})

test('private cancellation is idempotent and rejects retained frames', () => {
  const f = fixture(); const cancel = scrollTo(f.element, 200, 100); f.run(0)
  const old = [...f.owner.pending.values()][0]
  cancel(); cancel(); old(50)
  expect(f.element.scrollTop).toBe(0)
  expect(f.pending()).toBe(0)
})

test('old disposer cannot cancel its replacement', () => {
  const f = fixture(); const cancel = scrollTo(f.element, 200, 100)
  scrollTo(f.element, 400, 100); cancel()
  f.run(0); f.run(100)
  expect(f.element.scrollTop).toBe(400)
  expect(f.pending()).toBe(0)
})

test('scroll getter reentry cannot resume the old interpolation', () => {
  const f = fixture(); let value = 0; let reenter = true
  Object.defineProperty(f.element, 'scrollTop', { configurable: true,
    get() {
      if (reenter) { reenter = false; scrollTo(f.element, 400, 0) }
      return value
    },
    set(next) { value = next },
  })
  scrollTo(f.element, 200, 100); f.run(0)
  expect(value).toBe(400)
  expect(f.pending()).toBe(0)
})

test('scroll setter reentry preserves the new task', () => {
  const f = fixture(); let value = 0; let reenter = true
  Object.defineProperty(f.element, 'scrollTop', { configurable: true,
    get() { return value },
    set(next) {
      value = next
      if (reenter) { reenter = false; scrollTo(f.element, 400, 100) }
    },
  })
  scrollTo(f.element, 200, 100); f.run(0)
  expect(f.pending()).toBe(1)
  f.run(0); f.run(100)
  expect(value).toBe(400)
  expect(f.pending()).toBe(0)
})

test('centers an overlay option immediately and top-aligns a plain time column', () => {
  const { element, pending } = fixture()
  const option = document.createElement('li')
  element.appendChild(option)
  replace(element, 'clientHeight', 180)
  replace(option, 'offsetTop', 320)
  replace(option, 'offsetHeight', 28)
  const release = alignTimeOption(element, option, true, 100)
  expect(element.scrollTop).toBe(244)
  expect(pending()).toBe(0)
  release()
  alignTimeOption(element, option, false)()
  expect(element.scrollTop).toBe(320)
})

test('keeps the new alignment when measuring an old option requests another scroll', () => {
  const { element } = fixture()
  const old = document.createElement('li')
  const next = document.createElement('li')
  element.append(old, next)
  replace(next, 'offsetTop', 320)
  Object.defineProperty(old, 'offsetTop', { get() {
    scrollTimeOption(element, next, false)
    return 120
  } })
  scrollTimeOption(element, old, false)
  expect(element.scrollTop).toBe(320)
})

test('realigns a revealed iframe column and ignores deliveries after cleanup', () => {
  const { element } = fixture(true)
  const option = element.ownerDocument.createElement('li')
  element.appendChild(option)
  const view = element.ownerDocument.defaultView!
  let notify!: () => void
  let disconnected = false
  replace(view, 'ResizeObserver', class {
    constructor(callback: () => void) { notify = callback }
    observe() {}
    disconnect() { disconnected = true }
  })
  replace(element, 'clientHeight', 0)
  replace(option, 'offsetTop', 320)
  replace(option, 'offsetHeight', 28)
  const release = alignTimeOption(element, option, true)
  replace(element, 'clientHeight', 180)
  notify()
  expect(element.scrollTop).toBe(244)

  replace(element, 'clientHeight', 0)
  notify()
  release()
  expect(disconnected).toBe(true)
  replace(element, 'clientHeight', 180)
  element.scrollTop = 100
  notify()
  expect(element.scrollTop).toBe(100)
})
