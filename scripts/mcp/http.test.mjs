import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { Agent, createServer, request } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { duplexPair } from 'node:stream'
import { test } from 'node:test'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { createHttpApp } from './http.mjs'
import { buildSnapshot } from './snapshots.mjs'

function createTestFetch(t, app) {
  const server = createServer(app)
  const agent = new Agent()
  agent.createConnection = () => {
    const [client, socket] = duplexPair()
    server.emit('connection', socket)
    return client
  }
  t.after(() => agent.destroy())
  return (url, { method, headers, body, signal } = {}) =>
    new Promise((resolve, reject) => {
      const req = request(url, { method, headers: Object.fromEntries(new Headers(headers)), signal, agent }, (res) => {
        const chunks = []
        res.on('data', (chunk) => chunks.push(chunk))
        res.on('error', reject)
        res.on('end', () => {
          const payload = res.statusCode === 202 ? null : Buffer.concat(chunks)
          resolve(new Response(payload, { status: res.statusCode, headers: res.headers }))
        })
      })
      req.on('error', reject)
      req.end(body)
    })
}

test('one HTTP endpoint serves exact Cedar React versions, standalone TSX demos, practices, and theme generation', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'cedar-react-http-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  const source = join(root, 'src')
  const demoDir = join(source, 'select', '__demos__')
  await mkdir(demoDir, { recursive: true })
  const practicesDir = join(root, 'docs', 'practices', 'form')
  await mkdir(practicesDir, { recursive: true })

  async function publish(version) {
    await writeFile(join(root, 'package.json'), JSON.stringify({ name: '@cedar-design/ui-react', version }))
    await writeFile(join(practicesDir, 'guide.zh-CN.md'), '# 分步表单页\n\n支持草稿恢复。\n')
    await writeFile(
      join(practicesDir, 'ProjectApplication.zh-CN.tsx'),
      `export default function FormPractice() { return <CButton>${version}</CButton>; }\n`,
    )
    for (const lang of ['zh-CN', 'en-US']) {
      await writeFile(
        join(demoDir, `Basic.${lang}.tsx`),
        `export default function Demo() { return <CSelect placeholder="${lang}-${version}" />; }\n`,
      )
      await writeFile(join(source, 'select', `API.${lang}.md`), `## Select API\n\n${lang} ${version}\n`)
      await writeFile(
        join(source, 'select', `EXAMPLES.${lang}.md`),
        `## Examples\n\n<demo src="./__demos__/Basic.${lang}.tsx"></demo>\n`,
      )
    }
    await writeFile(join(root, version + '.json.gz'), await buildSnapshot(source, version))
  }

  await publish('0.4.0')
  const fetch = createTestFetch(t, createHttpApp(root))
  const client = new Client({ name: 'http-test', version: '1.0.0' })
  const url = new URL('http://127.0.0.1:4319/react/mcp')

  for (const path of ['/mcp', '/vue/mcp']) {
    assert.equal((await fetch(new URL(path, url), { method: 'POST' })).status, 404)
  }
  const getResp = await fetch(url, { method: 'GET' })
  assert.equal(getResp.status, 405)
  assert.equal(getResp.headers.get('allow'), 'POST')

  await client.connect(new StreamableHTTPClientTransport(url, { fetch }))
  t.after(() => client.close())
  const call = (name, args = {}) => client.callTool({ name, arguments: args })

  assert.deepEqual(JSON.parse((await call('list_versions')).content[0].text), {
    package: '@cedar-design/ui-react',
    releases: [{ version: '0.4.0', locales: ['zh-CN', 'en-US'] }],
  })

  await publish('0.4.1')
  assert.deepEqual(
    JSON.parse((await call('list_versions')).content[0].text).releases.map((r) => r.version),
    ['0.4.1', '0.4.0'],
  )

  const theme = JSON.parse((await call('generate_theme_from_seed', { primary: '#eaff68', radius: 'pill' })).content[0].text)
  assert.equal(theme['--c-sys-color-action-primary'], '#eaff68')

  for (const version of ['0.4.1', '0.4.0']) {
    const practice = await call('get_practice', { version, practice: 'form' })
    assert.ok(practice.content[1].text.endsWith('https://cedar.show/react/zh-CN/practices/form/'))
    assert.ok(practice.content.some((block) => block.text.includes("@cedar-design/ui-react/button") && block.text.includes(version)))
    assert.equal((await call('search_practices', { version, locale: 'en-US' })).isError, true)

    for (const locale of ['zh-CN', 'en-US']) {
      const args = { version, locale, component: 'select' }
      const component = await call('get_component', args)
      assert.ok(component.content[0].text.includes(`${locale} ${version}`))
      const demoSource = `../examples/select/__demos__/Basic.${locale}.tsx`
      assert.ok(component.content[0].text.includes(demoSource))
      const demo = await call('get_demo', { ...args, source: demoSource })
      assert.match(demo.content[0].text, /@cedar-design\/ui-react\/select/)
      assert.ok(demo.content[0].text.includes(`${locale}-${version}`))
    }
  }

  const missing = await call('get_component', { component: 'select', version: '9.9.9' })
  assert.equal(missing.isError, true)
  assert.match(missing.content[0].text, /Unavailable Cedar React version: 9\.9\.9\. Use list_versions\./)
  assert.equal((await fetch(url, { method: 'POST', headers: { origin: 'https://unrelated.example' } })).status, 403)

  for (const origin of ['https://cedar.show', 'https://www.cedar.show']) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    })
    assert.equal(response.status, 200)
    assert.equal((await response.json()).result.tools.length, 7)
  }
})
