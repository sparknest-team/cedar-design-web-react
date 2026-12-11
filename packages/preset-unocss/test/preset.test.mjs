import assert from 'node:assert/strict'
import test from 'node:test'
import { createGenerator, presetUno } from 'unocss'
import { presetCedar } from '../src/index.ts'

test('generates only its own prefix after another generator has used the base preset', async () => {
  const foreign = await createGenerator({ presets: [presetUno({ prefix: 'mp-' })] })
  const foreignCss = await foreign.generate('mp-p-12', { preflights: false })
  assert.ok(foreignCss.matched.has('mp-p-12'))

  const uno = await createGenerator({ presets: presetCedar() })
  const result = await uno.generate('c-text-md c-p-12 c-container mp-text-md mp-p-12 mp-container', { preflights: false })
  assert.ok(result.matched.has('c-text-md'))
  assert.ok(result.matched.has('c-p-12'))
  assert.ok(result.matched.has('c-container'))
  assert.ok(!result.matched.has('mp-text-md'))
  assert.ok(!result.matched.has('mp-p-12'))
  assert.ok(!result.matched.has('mp-container'))
  assert.match(result.css, /var\(--c-font-size-md\)/)
})
