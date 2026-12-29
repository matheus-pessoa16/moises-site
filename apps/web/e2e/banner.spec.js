import { test, expect } from '@playwright/test'
import { bannerDoDia } from '../src/components/site/bannerDoDia.js'

const carnaval = { id: 'carnaval', inicio: '2099-02-10', fim: '2099-02-12' }

test('o banner vale pelo dia da loja, com o último dia incluído', () => {
  const no = (hora) => bannerDoDia([carnaval], new Date(hora))?.id
  expect(no('2099-02-09T23:59:00-03:00')).toBeUndefined()
  expect(no('2099-02-10T00:00:00-03:00')).toBe('carnaval')
  expect(no('2099-02-12T23:59:00-03:00')).toBe('carnaval')
  expect(no('2099-02-13T00:00:00-03:00')).toBeUndefined()
})

test('em datas que se cruzam, vale o que começou por último', () => {
  const verao = { id: 'verao', inicio: '2099-01-01', fim: '2099-03-01' }
  expect(bannerDoDia([verao, carnaval], new Date('2099-02-11T12:00:00-03:00')).id).toBe('carnaval')
  expect(bannerDoDia([verao, carnaval], new Date('2099-02-20T12:00:00-03:00')).id).toBe('verao')
})

const arte = (page, resposta) => page.route('**/arte-de-teste.svg*', (r) => r.fulfill(resposta))
const DESENHO = { contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="3"><rect width="8" height="3"/></svg>' }

test('fora da campanha a página não muda', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Ver serviços' })).toHaveAttribute('href', '#depois')
  await expect(page.locator('#campanha')).toHaveCount(0)
})

test('na campanha, "Ver serviços" para no banner, que abre o WhatsApp', async ({ page }) => {
  await arte(page, DESENHO)
  await page.clock.setFixedTime(new Date('2099-02-11T12:00:00-03:00'))
  await page.goto('/')
  await page.getByRole('link', { name: 'Ver serviços' }).click()
  await expect(page.locator('#campanha')).toBeInViewport()
  const link = page.getByRole('link', { name: 'Campanha de teste' })
  await expect(link).toHaveAttribute('href', /wa\.me\/\d+\?text=Vi%20a%20campanha/)
})

test('se a arte não carregar, a faixa some', async ({ page }) => {
  await arte(page, { status: 404 })
  await page.clock.setFixedTime(new Date('2099-02-11T12:00:00-03:00'))
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Ver serviços' })).toHaveAttribute('href', '#depois')
  await expect(page.locator('#campanha')).toHaveCount(0)
})
