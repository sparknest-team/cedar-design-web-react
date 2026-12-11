import assert from 'node:assert/strict'
import test from 'node:test'
import { evaluateManifests } from './publish-metadata-check.mjs'

test('validates public package repository directory and publishConfig', () => {
  const ok = evaluateManifests({
    expectedRepo: 'sparknest-team/cedar-design-web-react',
    entries: [
      { dir: 'packages/shared', manifest: { name: '@cedar-design/shared-react', private: true } },
      {
        dir: 'packages/ui',
        manifest: {
          name: '@cedar-design/ui-react',
          publishConfig: { access: 'public' },
          repository: { type: 'git', url: 'git+https://github.com/sparknest-team/cedar-design-web-react.git', directory: 'packages/ui' },
        },
      },
    ],
  })
  assert.deepEqual(ok, { problems: [], checked: 1, skipped: 1 })
})
