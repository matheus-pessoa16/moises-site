import { test, expect } from '@playwright/test'

let fotoDoPainel
test.beforeAll(async () => {
  globalThis.__PAINEL__ = {} // na montagem do site, quem preenche é o Vite
  ;({ fotoDoPainel } = await import('../src/data/painel.js'))
})

const enviada = { url: 'https://cdn.sanity.io/x-3000x2000.jpg', largura: 3000, altura: 2000, alt: 'Palco' }

test('a foto do painel sai em vários tamanhos, até 2200 px', () => {
  const f = fotoDoPainel(enviada)
  expect(f.srcSet.split(', ').map((x) => x.split(' ')[1])).toEqual(['640w', '960w', '1280w', '1600w', '2200w'])
  expect(f.src).toContain('w=1280&')
  expect(f.foco).toBeFalsy()
})

test('uma foto pequena não é ampliada', () => {
  const f = fotoDoPainel({ ...enviada, largura: 700, altura: 500 })
  expect(f.srcSet.split(', ').map((x) => x.split(' ')[1])).toEqual(['640w', '700w'])
})

test('o recorte marcado muda a medida, e o ponto principal vale dentro dele', () => {
  const f = fotoDoPainel({ ...enviada, crop: { left: 0.5, right: 0, top: 0, bottom: 0.5 }, hotspot: { x: 0.75, y: 0.25 } })
  expect([f.width, f.height]).toEqual([1500, 1000])
  expect(f.src).toContain('rect=1500,0,1500,1000&')
  expect(f.foco).toEqual(['50%', '50%'])
})
