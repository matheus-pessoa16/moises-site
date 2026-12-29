// As datas valem no horário da loja, de meia-noite a meia-noite, com o último dia incluído.
const hojeNaLoja = (agora) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Fortaleza', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(agora)

// Um banner por vez: em datas que se cruzam, vale o que começou por último.
export function bannerDoDia(banners, agora = new Date()) {
  const hoje = hojeNaLoja(agora)
  return banners
    .filter((b) => b.inicio <= hoje && hoje <= b.fim)
    .sort((a, b) => b.inicio.localeCompare(a.inicio))[0] ?? null
}
