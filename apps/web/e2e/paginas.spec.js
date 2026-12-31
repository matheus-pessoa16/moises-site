import { test, expect } from '@playwright/test'

const PAGINAS = ['/', '/servicos', '/galeria', '/sobre', '/contato', '/trabalhe-conosco', '/privacidade', '/termos', '/nao-existe']

// As folhas de Serviços ficam empilhadas: o foco traz para a frente a que estiver coberta.
async function abrirDaFolha(page, name) {
  const link = page.getByRole('link', { name })
  await link.focus()
  await link.click({ timeout: 5000 })
}

for (const pagina of PAGINAS) {
  test(`${pagina} não sobra para os lados no celular`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(pagina, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('h1').first()).toBeVisible()
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(sobra).toBeLessThanOrEqual(0)
  })
}

test('o serviço escolhido chega preenchido no pedido e vai para o WhatsApp', async ({ page }) => {
  await page.goto('/servicos', { waitUntil: 'domcontentloaded' })
  await abrirDaFolha(page, 'Pedir orçamento de fachadas')
  await expect(page).toHaveURL(/\/contato\?servico=fachadas#pedido/)
  await expect(page.locator('select[name="frente"]')).toHaveValue('fachadas')
  await page.locator('input[name="nome"]').fill('Maria')
  const href = await page.getByRole('link', { name: 'Abrir no WhatsApp' }).getAttribute('href')
  const texto = new URL(href).searchParams.get('text')
  expect(texto).toContain('Sou Maria')
  expect(texto).toContain('Serviço: Fachadas')
})

test('a galeria mostra as fotos da frente escolhida e abre a foto clicada', async ({ page }) => {
  await page.goto('/servicos', { waitUntil: 'domcontentloaded' })
  await abrirDaFolha(page, 'Ver fotos de brindes')
  await expect(page.locator('h1')).toHaveText('Brindes')
  await expect(page.locator('.album-card')).toHaveCount(10)
  await page.getByRole('button', { name: 'Caneca' }).click()
  const visor = page.getByRole('dialog')
  await expect(visor).toContainText('2 de 10')
  await page.keyboard.press('ArrowRight')
  await expect(visor).toContainText('3 de 10')
  await page.keyboard.press('Escape')
  await expect(visor).toBeHidden()
  await page.getByRole('button', { name: 'Todos' }).click()
  await expect(page.locator('h1')).toHaveText('Galeria')
})

test('os endereços antigos da galeria continuam valendo', async ({ page }) => {
  await page.goto('/galeria?category=toldo', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('h1')).toHaveText('Fachadas')
})

test('em Serviços, a foto abre em tela cheia sem texto e volta para o mesmo lugar', async ({ page }) => {
  await page.goto('/servicos#brindes', { waitUntil: 'domcontentloaded' })
  await expect(page.locator('#brindes')).toBeInViewport()
  const antes = await page.evaluate(() => window.scrollY)
  await page.getByRole('button', { name: 'Ver em tela cheia: Agenda da Arena' }).click()
  const visor = page.getByRole('dialog')
  // as duas da página e o resto da galeria, sem repetir
  await expect(visor).toContainText('1 de 10')
  const visivel = await visor.evaluate((d) => [...d.querySelectorAll('p, h2, span, a')].filter((e) => e.getBoundingClientRect().width > 2 && e.textContent.trim()).length)
  expect(visivel).toBe(0)
  await visor.getByRole('button', { name: 'Ampliar a foto' }).click()
  await expect(visor.getByRole('button', { name: 'Ampliar a foto' })).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Escape')
  await expect(visor).toBeHidden()
  expect(await page.evaluate(() => window.scrollY)).toBe(antes)
})

test('nas festas, o botão abre a foto da festa em tela cheia', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const botao = page.getByRole('button', { name: 'Ver a foto em tela cheia' })
  await botao.scrollIntoViewIfNeeded()
  await botao.click()
  await expect(page.getByRole('dialog')).toContainText('1 de 4')
})
