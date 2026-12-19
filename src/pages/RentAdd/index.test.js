import React from 'react'
import ReactDOM from 'react-dom'
import { act, Simulate } from 'react-dom/test-utils'
import { MemoryRouter } from 'react-router-dom'
import RentAdd from './index'

let container, form

beforeEach(() => {
  container = document.createElement('div')
  act(() => {
    ReactDOM.render(<MemoryRouter><RentAdd /></MemoryRouter>, container)
  })
  form = container.querySelector('form')
})

afterEach(() => {
  act(() => { ReactDOM.unmountComponentAtNode(container) })
})

test('requires a community and positive whole monthly rent', () => {
  const { community, rent } = form.elements
  community.value = '   '
  rent.value = '1800'
  expect(form.checkValidity()).toBe(false)
  community.value = '阳光花园'
  for (const value of ['', '-1', '0', '1.5']) {
    rent.value = value
    expect(form.checkValidity()).toBe(false)
  }
  rent.value = '1800'
  expect(form.checkValidity()).toBe(true)
})

test('previews locally and clears the preview after an edit', () => {
  const { community, rent, type } = form.elements
  community.value = ' 阳光花园 '
  rent.value = '1800'
  type.value = '合租'
  const submit = new Event('submit', { bubbles: true, cancelable: true })
  act(() => { form.dispatchEvent(submit) })
  expect(submit.defaultPrevented).toBe(true)
  const preview = container.querySelector('[role="status"]')
  expect(preview.textContent).toContain('合租 · 阳光花园')
  expect(preview.textContent).toContain('1800 元/月')
  rent.value = '2000'
  act(() => { Simulate.change(rent) })
  expect(preview.textContent).toBe('')
  expect(container.querySelector('a').getAttribute('href')).toBe('/home')
})
