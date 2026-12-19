import React from 'react'
import ReactDOM from 'react-dom'
import { act } from 'react-dom/test-utils'
import person from '../../../public/data/person.json'
import HooksDemo from './index'

const originalFetch = global.fetch
const publicUrl = process.env.PUBLIC_URL
let container

beforeEach(() => {
  container = document.createElement('div')
  global.fetch = jest.fn()
})

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container) })
  global.fetch = originalFetch
  process.env.PUBLIC_URL = publicUrl
})

function mount() {
  ReactDOM.render(<HooksDemo />, container)
}

test.each(['', '/react-h5'])('loads the bundled example under "%s"', async base => {
  process.env.PUBLIC_URL = base
  global.fetch.mockResolvedValue({ ok: true, json: async () => person })
  await act(async () => { mount() })

  expect(global.fetch).toHaveBeenCalledTimes(1)
  expect(global.fetch.mock.calls[0][0]).toBe(`${base}/data/person.json`)
  expect(Array.from(container.querySelectorAll('.useEffect p'), p => p.textContent)).toEqual([
    "You're viewing: Luke Skywalker",
    'Height: 172',
    'Mass: 77'
  ])
})

test.each([
  ['HTTP error', async () => ({ ok: false, status: 404, json: async () => person })],
  ['invalid JSON', async () => ({ ok: true, json: () => JSON.parse('<html>') })],
  ['missing fields', async () => ({ ok: true, json: async () => ({}) })],
  ['invalid name', async () => ({ ok: true, json: async () => ({ ...person, name: {} }) })],
  ['network error', async () => { throw new Error('offline') }]
])('shows a failure message for %s', async (_, request) => {
  global.fetch.mockImplementation(request)
  await act(async () => { mount() })
  expect(container.querySelector('[role="status"]').textContent).toContain('人物数据加载失败')
})

test('shows loading and cancels the pending request on unmount', () => {
  global.fetch.mockReturnValue(new Promise(() => {}))
  act(mount)
  expect(container.querySelector('[role="status"]').textContent).toContain('正在加载人物数据')
  const { signal } = global.fetch.mock.calls[0][1]
  expect(signal.aborted).toBe(false)
  act(() => { ReactDOM.unmountComponentAtNode(container) })
  expect(signal.aborted).toBe(true)
})
