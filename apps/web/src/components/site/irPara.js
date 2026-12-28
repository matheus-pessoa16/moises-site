// Ir é ir: a rolagem suave do site atravessaria a página inteira em um segundo.
export function irAte(alvo) {
  if (!alvo) return
  alvo.scrollIntoView({ behavior: 'instant' })
  alvo.focus({ preventScroll: true })
}

export function irPara(ev) {
  ev.preventDefault()
  irAte(document.querySelector(ev.currentTarget.getAttribute('href')))
}
