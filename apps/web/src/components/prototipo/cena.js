// A cena 3D da abertura. Não sabe nada de rolagem: quem anima é o roteiro,
// mudando os números de `estado`. Aqui só se monta, se mede e se desenha.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, CustomBlending, DirectionalLight,
  DoubleSide, Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, OneFactor, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, Points, Scene, ShaderMaterial, SRGBColorSpace, Texture,
  TorusGeometry, Vector3, Vector4, WebGLRenderer, ZeroFactor,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { arquivo } from './pecas'
import { criarPortal, VAO_PORTAL } from './portal'
import { criarFundo, PALETA } from './tinta'

const FOV = 38
const TAN = Math.tan((FOV * Math.PI) / 360)
const alturaVista = (d) => 2 * d * TAN

// Distância de repouso de cada peça até a câmera. É o que dá a paralaxe.
const LONGE = { cracha: 1.6, portal: 10, plateia: 22, palco: 30 }

// onde está o palco na foto (de 0 a 1): no vão e, na tela em pé, também no fim
const CENTRO_PALCO = { u: 0.6, v: 0.58, cheio: 0.56 }

export function estadoInicial() {
  return {
    // fora: o crachá sai pela base. depois: ele volta, caindo de cima (volta vai de 0 a 1).
    cracha: { fora: 0, depois: 0, volta: 0, rx: 0, ry: 0 },
    // monta é só da chegada da página; o resto anda com a rolagem
    portal: { monta: 0, centro: 0, aprox: 0, giro: 0 },
    // passou: 0 é o palco visto pelo vão, 1 é o palco na tela toda
    palco: { passou: 0, plateia: -0.35, fogo: 1 },
    // fundo de tinta: centro em fração da tela e tamanho da mancha
    tinta: { x: 0.73, y: 0.5, forca: 0.8, alcance: 0.5, passo: 0 },
    foco: 2,
  }
}

// Soma luz sem escurecer o que está atrás do canvas (os textos da página).
const SOMA = {
  blending: CustomBlending,
  blendSrc: OneFactor,
  blendDst: OneFactor,
  blendSrcAlpha: ZeroFactor,
  blendDstAlpha: OneFactor,
}

const VERTICE = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`

const PALCO = /* glsl */ `
  uniform sampler2D mapa;
  uniform float alfa, tempo, fogo;
  uniform vec4 portal;
  varying vec2 vUv;
  void main() {
    // até você atravessar, a festa só existe dentro do símbolo (centro e raios em pixels)
    if (length((gl_FragCoord.xy - portal.xy) / portal.zw) > 1.0) discard;
    vec4 foto = texture2D(mapa, vUv);
    float claro = smoothstep(0.55, 1.0, max(foto.r, foto.g));
    float pulso = sin(tempo * 7.0 + vUv.x * 9.0) * sin(tempo * 4.3 + vUv.y * 5.0);
    gl_FragColor = vec4(foto.rgb * (1.0 + claro * (0.5 + 0.5 * pulso) * 0.3 * fogo), foto.a * alfa);
  }`

function carregar(url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = url
  })
}

export function criarCena(canvas, { retrato, canvasTinta }) {
  const renderer = new WebGLRenderer({
    canvas, alpha: true, antialias: true, powerPreference: 'high-performance',
  })
  renderer.setClearColor(0x000000, 0)
  const cena = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.05, 80)
  const estado = estadoInicial()
  const fundo = criarFundo(canvasTinta)
  const descartar = []
  const guardar = (o) => { descartar.push(o); return o }
  const plano = guardar(new PlaneGeometry(1, 1))
  const vista = { w: 1, h: 1, aspecto: 1 }

  // ---------- o palco e a plateia ----------
  const uPortal = { value: new Vector4(0, 0, 1e6, 1e6) }
  const foto = (ordem) => {
    const u = { mapa: { value: null }, alfa: { value: 0 }, tempo: { value: 0 }, fogo: { value: 0 }, portal: uPortal }
    const malha = new Mesh(plano, guardar(new ShaderMaterial({
      uniforms: u, vertexShader: VERTICE, fragmentShader: PALCO,
      transparent: true, depthTest: false, depthWrite: false, side: DoubleSide,
    })))
    malha.renderOrder = ordem
    malha.visible = false
    malha.frustumCulled = false
    return { malha, u, aspecto: 1 }
  }
  const palco = foto(0)
  const plateia = foto(2)

  const portal = criarPortal(guardar)

  // ---------- crachá, este sim um objeto ----------
  const cracha = new Group()
  const CW = 0.64
  const papel = guardar(new BoxGeometry(CW, 1, 0.008, 12, 18, 1))
  {
    // leve curva, como PVC que já pendurou no pescoço
    const p = papel.attributes.position
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - p.getX(i) ** 2 * 0.16 + p.getY(i) ** 2 * 0.03)
    papel.computeVertexNormals()
  }
  const base = { transparent: true, envMapIntensity: 0.16 }
  const frente = guardar(new MeshPhysicalMaterial({ ...base, roughness: 0.95, clearcoat: 0.32, clearcoatRoughness: 0.3 }))
  const lateral = guardar(new MeshStandardMaterial({ ...base, color: '#e9e6f5', roughness: 0.6 }))
  const costas = guardar(new MeshStandardMaterial({ ...base, color: '#3d1f9e', roughness: 0.5 }))
  const cartao = new Mesh(papel, [lateral, lateral, lateral, lateral, frente, costas])
  cartao.position.y = -0.5
  const metal = guardar(new MeshStandardMaterial({ transparent: true, color: '#a9afbc', metalness: 1, roughness: 0.34, envMapIntensity: 0.45 }))
  const presilha = new Mesh(guardar(new BoxGeometry(0.066, 0.115, 0.03)), metal)
  presilha.position.set(0, 0.008, 0.012)
  const argola = new Mesh(guardar(new TorusGeometry(0.034, 0.007, 10, 28)), metal)
  argola.position.set(0, 0.083, 0.012)
  cracha.add(cartao, presilha, argola)
  cracha.visible = false
  cracha.traverse((o) => { o.renderOrder = 21; o.frustumCulled = false })

  // cordão: duas fitas de cetim que torcem, do alto da tela até a argola
  const TRECHOS = 28
  const cetim = guardar(new MeshPhysicalMaterial({
    ...base, color: '#4a0d70', roughness: 0.38, sheen: 0.5, sheenColor: new Color('#b25be6'),
    sheenRoughness: 0.4, side: DoubleSide, envMapIntensity: 0.5,
  }))
  const fitas = [-1, 1].map((lado) => {
    const geo = guardar(new BufferGeometry())
    geo.setAttribute('position', new BufferAttribute(new Float32Array((TRECHOS + 1) * 6), 3))
    const idx = []
    for (let i = 0; i < TRECHOS; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2)
    geo.setIndex(idx)
    const malha = new Mesh(geo, cetim)
    malha.renderOrder = 20
    malha.frustumCulled = false
    malha.visible = false
    return { lado, geo, malha }
  })

  const chave = new DirectionalLight('#ffffff', 2.5)
  chave.position.set(-1.2, 1.6, 2.4)
  const contra = new DirectionalLight(new Color(...PALETA.luzB), 2.6)
  contra.position.set(2, 0.2, 0.35)
  const contraA = new DirectionalLight(new Color(...PALETA.luzA), 2.4)
  contraA.position.set(-2, -0.6, 0.35)
  const pmrem = new PMREMGenerator(renderer)
  const sala = new RoomEnvironment()
  const ambiente = guardar(pmrem.fromScene(sala, 0.04))
  cena.environment = ambiente.texture
  sala.dispose()
  pmrem.dispose()

  // ---------- pontos de luz: as faíscas do palco ----------
  const pontos = (n, ordem, vertexShader, u, sorteio) => {
    const defines = u.portal ? { NA_PORTA: '' } : {}
    const geo = guardar(new BufferGeometry())
    const a = new Float32Array(n * 3)
    const b = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) sorteio(a, b, i)
    geo.setAttribute('position', new BufferAttribute(a, 3))
    geo.setAttribute('sorte', new BufferAttribute(b, 4))
    const m = new Points(geo, guardar(new ShaderMaterial({
      uniforms: u, defines, vertexShader, transparent: true, depthTest: false, depthWrite: false,
      ...SOMA,
      fragmentShader: /* glsl */ `
        varying vec4 vCor;
        #ifdef NA_PORTA
          uniform vec4 portal;
        #endif
        void main() {
          #ifdef NA_PORTA
            if (length((gl_FragCoord.xy - portal.xy) / portal.zw) > 1.0) discard;
          #endif
          float r = length(gl_PointCoord - 0.5) * 2.0;
          gl_FragColor = vec4(vCor.rgb * vCor.a * (smoothstep(1.0, 0.0, r) + smoothstep(0.35, 0.0, r)), 1.0);
        }`,
    })))
    m.renderOrder = ordem
    m.frustumCulled = false
    return m
  }
  const quatro = (b, i) => { for (let j = 0; j < 4; j++) b[i * 4 + j] = Math.random() }

  // bases dos fogos, em (u, v) da foto do palco
  const FOGOS = [[0.38, 0.212], [0.408, 0.21], [0.455, 0.212], [0.492, 0.212], [0.512, 0.212]]
  const uFaisca = { tempo: { value: 0 }, fogo: { value: 0 }, px: { value: 1 }, portal: uPortal }
  const faiscas = pontos(retrato ? 260 : 460, 1, /* glsl */ `
    attribute vec4 sorte;
    uniform float tempo, fogo, px;
    varying vec4 vCor;
    void main() {
      float t = fract(tempo * (0.45 + sorte.w * 0.35) + sorte.z);
      vec3 p = position;
      p.x += (sorte.x - 0.5) * 0.12 * t;
      p.y += (0.34 + 0.2 * sorte.y) * t - 0.3 * t * t;
      p.z += (sorte.y - 0.3) * 6.0 * t;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = px * (0.06 + 0.12 * sorte.w) * (1.0 - t * 0.5) / max(1.0, -mv.z);
      vCor = vec4(mix(vec3(1.0, 0.93, 0.75), vec3(1.0, 0.42, 0.08), t), (1.0 - t) * fogo);
    }`, uFaisca, (a, b, i) => {
    const [u, v] = FOGOS[i % FOGOS.length]
    a.set([u - 0.5, v - 0.5, 0], i * 3)
    quatro(b, i)
  })
  palco.malha.add(faiscas)

  cena.add(palco.malha, plateia.malha, portal.anel, cracha, chave, contra, contraA)
  fitas.forEach((f) => cena.add(f.malha))

  // ---------- texturas ----------
  let vivo = true
  let qualidade = Math.min(window.devicePixelRatio || 1, retrato ? 2 : 1.6)
  const lado = canvas.clientWidth * qualidade
  const pronto = {}
  const textura = async (nome, comCor = false) => {
    const img = await carregar(arquivo(nome))
    if (!vivo) return null
    const t = guardar(new Texture(img))
    if (comCor) t.colorSpace = SRGBColorSpace
    t.anisotropy = 4
    t.needsUpdate = true
    renderer.initTexture(t)
    return t
  }
  const receber = (peca) => (t) => {
    if (!t) return
    peca.u.mapa.value = t
    peca.aspecto = t.image.width / t.image.height
    peca.pronta = true
  }

  const carregarTudo = async () => {
    frente.map = await textura('peca-cracha-896', true)
    if (!vivo) return
    frente.needsUpdate = true
    pronto.cracha = true
    const falhas = await Promise.allSettled([
      // a mesma foto deitada nos dois: em pé ela mostra o palco inteiro pelo vão
      textura(lado > 2100 || retrato ? 'palco-2880' : 'palco-1920').then(receber(palco)),
      retrato ? null : textura('peca-plateia-1920').then(receber(plateia)),
    ])
    falhas.filter((f) => f.status === 'rejected').forEach((f) => console.warn('Abertura: imagem não carregou', f.reason))
  }

  // ---------- medidas ----------
  const medida = {}
  // livre: onde termina o texto da primeira tela, para o símbolo caber abaixo dele
  function medir(w, h, livre) {
    vista.w = w
    vista.h = h
    vista.aspecto = w / h
    camera.aspect = vista.aspecto
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(qualidade)
    renderer.setSize(w, h, false)
    tintaAntes = 1 // redimensionar apaga o canvas
    fundo?.medir(w, h, nitidezTinta * (retrato ? 0.8 : 0.6))
    const H = (d) => alturaVista(d)
    const W = (d) => alturaVista(d) * vista.aspecto
    medida.cracha = retrato ? Math.min(H(LONGE.cracha) * 0.5, W(LONGE.cracha) * 0.95) : Math.min(H(LONGE.cracha) * 0.66, W(LONGE.cracha) * 0.42)
    // daqui para baixo, em pixels da tela
    const crachaPx = (medida.cracha / H(LONGE.cracha)) * h
    if (retrato) {
      const topo = Math.min(livre || h * 0.4, h * 0.55)
      const raio = Math.min(w * 0.47, (h - topo) * 0.46)
      const x = w * 0.5
      const y = topo + (h - topo) * 0.52
      medida.portal = { x, y, raio }
      medida.repouso = { x: x + raio * 0.55, topo: y - raio * 0.08, alt: raio * 1.08, puxa: 0.8 }
      medida.volta = { x: w * 0.63, topo: h / 2 + h * 0.03 - crachaPx * 0.21, alt: crachaPx / 2 }
    } else {
      const raio = Math.min(h * 0.43, w * 0.25)
      const x = w * 0.72
      const y = h * 0.525
      medida.portal = { x, y, raio }
      medida.repouso = { x: x - raio * 0.76, topo: y + raio * 0.02, alt: Math.min(raio * 1.22, h - y - raio * 0.06), puxa: 0 }
      medida.volta = { x: w * 0.71, topo: h * 0.27, alt: crachaPx / 1.7 }
    }
    uFaisca.px.value = (h * qualidade) / TAN / 2
    portal.comuns.res.value.set(canvas.width, canvas.height)
  }

  // ---------- pêndulo do crachá: a rolagem empurra, a mola traz de volta ----------
  const mola = { a: 0.5, v: 0, ry: 0.5, vry: 0 }
  const olhar = { x: 0, y: 0, ax: 0, ay: 0 }
  let empurrao = 0
  const mirar = (x, y) => { olhar.ax = x; olhar.ay = y }
  const empurrar = (v) => { empurrao = Math.max(-1, Math.min(1, v)) }

  const topo = new Vector3()
  const canto = new Vector3()
  const argolaNoMundo = new Vector3()
  function desenharFita({ lado: s, geo }, t, larguraFita) {
    const p = geo.attributes.position
    for (let i = 0; i <= TRECHOS; i++) {
      const q = i / TRECHOS
      const e = 1 - q
      // curva: sai da argola, abre para o lado e sobe até fora da tela
      const meioX = argolaNoMundo.x + s * 0.02 - mola.a * 0.1 + (topo.x - argolaNoMundo.x) * 0.5
      const meioY = argolaNoMundo.y + (topo.y - argolaNoMundo.y) * 0.5
      const x = e * e * argolaNoMundo.x + 2 * e * q * meioX + q * q * (topo.x + s * (retrato ? 0.06 : 0.15))
      const y = e * e * argolaNoMundo.y + 2 * e * q * meioY + q * q * topo.y
      const z = argolaNoMundo.z + q * (s * 0.05 - 0.04)
      const torce = s * (0.35 + q * 2.1) + mola.ry * (1 - q) + Math.sin(t * 0.7 + q * 3) * 0.12
      const dx = Math.cos(torce) * larguraFita
      const dz = Math.sin(torce) * larguraFita
      p.setXYZ(i * 2, x - dx, y, z - dz)
      p.setXYZ(i * 2 + 1, x + dx, y, z + dz)
    }
    p.needsUpdate = true
    geo.computeVertexNormals()
  }

  let antes = 0
  let tintaAntes = 1
  let nitidezTinta = 1
  let relogio = 0
  let lentos = 0
  let quadros = 0
  function pintar(agora) {
    const bruto = antes ? (agora - antes) / 1000 : 0.016
    antes = agora
    const dt = Math.min(bruto, 0.04)
    relogio += dt
    const e = estado

    // máquina fraca: baixa a resolução, primeiro a da tinta, em vez de engasgar
    if (bruto < 0.2 && ++quadros > 30) {
      lentos = bruto > 0.027 ? lentos + 1 : Math.max(0, lentos - 0.5)
      if (lentos > 30 && (qualidade > 1 || nitidezTinta > 0.5)) {
        if (nitidezTinta > 0.5) nitidezTinta *= 0.65
        else qualidade = Math.max(1, qualidade * 0.75)
        lentos = 0
        medir(vista.w, vista.h)
      }
    }

    olhar.x += (olhar.ax - olhar.x) * Math.min(1, dt * 4)
    olhar.y += (olhar.ay - olhar.y) * Math.min(1, dt * 4)
    camera.position.set(olhar.x * 0.035 * e.foco, olhar.y * 0.02 * e.foco, 0)
    camera.lookAt(0, 0, -e.foco)

    const H = alturaVista
    const W = (d) => alturaVista(d) * vista.aspecto
    uFaisca.tempo.value = relogio


    const { w, h } = vista
    const mistura = (a, b, q) => a + (b - a) * q
    // quantas unidades do mundo vale um pixel, na distância d
    const porPx = (d) => H(d) / h

    // o símbolo
    const p = medida.portal
    const perto = Math.pow(0.09, e.portal.aprox)
    const x = mistura(p.x, w / 2, e.portal.centro)
    const y = mistura(p.y, h / 2, e.portal.centro)
    const dist = LONGE.portal * perto
    portal.anel.visible = e.portal.aprox < 0.995
    portal.anel.scale.setScalar(p.raio * porPx(LONGE.portal))
    portal.anel.position.set((x - w / 2) * porPx(dist), (h / 2 - y) * porPx(dist), -dist)
    portal.anel.rotation.set(-olhar.y * 0.1 + Math.sin(relogio * 0.5) * 0.035, olhar.x * 0.16 + Math.sin(relogio * 0.37) * 0.05, 0)
    portal.roda.rotation.z = -e.portal.giro * (Math.PI / 4)
    portal.comuns.tempo.value = relogio
    portal.comuns.luz.value.set(-0.35 + olhar.x * 0.7, 0.5 + olhar.y * 0.5, 0.75).normalize()
    portal.montar(e.portal.monta)

    // o vão do símbolo, projetado na tela: é o recorte do palco
    let diametro = Infinity
    if (portal.anel.visible) {
      portal.anel.updateMatrixWorld()
      camera.updateMatrixWorld()
      const px = (u, v) => {
        canto.set(u, v, 0).applyMatrix4(portal.anel.matrixWorld).project(camera)
        return [(canto.x + 1) / 2 * canvas.width, (canto.y + 1) / 2 * canvas.height]
      }
      const [cx, cy] = px(0, 0)
      const [ax, ay] = px(VAO_PORTAL, 0)
      const [bx, by] = px(0, VAO_PORTAL)
      const rx = Math.hypot(ax - cx, ay - cy)
      uPortal.value.set(cx, cy, rx, Math.hypot(bx - cx, by - cy))
      diametro = (rx * 2 * w) / canvas.width
    } else uPortal.value.set(0, 0, 1e6, 1e6)

    // palco e plateia: de dentro do vão até a tela toda
    const chegou = Math.min(1, Math.max(0, e.portal.monta * 2 - 1))
    palco.malha.visible = Boolean(palco.pronta) && chegou > 0.001
    if (palco.malha.visible) {
      const d = LONGE.palco
      const a = palco.aspecto
      const cheia = Math.max(H(d), W(d) / a) * (retrato ? 1.27 : 1.1)
      const sobraX = (cheia * a - W(d) * 1.08) / 2
      // em pé a tela corta os lados: centraliza no palco, não no meio da foto
      const cheiaX = retrato ? (0.5 - CENTRO_PALCO.cheio) * cheia * a : -Math.min(sobraX, cheia * a * 0.06)
      const cheiaY = retrato ? -(0.5 - CENTRO_PALCO.v) * cheia : ((cheia - H(d) * 1.06) / 2) * 0.6
      // pelo vão: a festa inteira cabe no símbolo
      const vao = 2 * p.raio * VAO_PORTAL
      // em pé o palco sobe mais dentro do vão
      const folga = retrato ? 1.36 : 1.26
      const v = retrato ? CENTRO_PALCO.v + 0.03 : CENTRO_PALCO.v
      const menor = vao * folga * porPx(d)
      const t = e.palco.passou
      // nunca menor que o buraco, para não aparecer borda de foto
      const cobre = Math.min(cheia, folga * diametro * porPx(d))
      const alt = Math.max(mistura(menor, cheia, t), cobre)
      const dentroX = (p.x - w / 2) * porPx(d) + (0.5 - CENTRO_PALCO.u) * menor * a
      const dentroY = (h / 2 - p.y) * porPx(d) - (0.5 - v) * menor
      palco.malha.scale.set(alt * a, alt, 1)
      palco.malha.position.set(mistura(dentroX, cheiaX, t), mistura(dentroY, cheiaY, t), -d)
      palco.u.alfa.value = chegou
      palco.u.tempo.value = relogio
      palco.u.fogo.value = e.palco.fogo
      uFaisca.fogo.value = e.palco.fogo * chegou
      uFaisca.px.value = ((h * qualidade) / TAN / 2) * (alt / cheia)
      plateia.malha.visible = Boolean(plateia.pronta) && e.palco.plateia > -0.34
      if (plateia.malha.visible) {
        const k = (LONGE.plateia / LONGE.palco) * 1.14
        const ph = (alt * a * k) / plateia.aspecto
        plateia.malha.scale.set(alt * a * k, ph, 1)
        const pe = (palco.malha.position.y - alt / 2) * k
        plateia.malha.position.set(palco.malha.position.x * k, pe + ph / 2 + e.palco.plateia * H(LONGE.plateia), -LONGE.plateia)
        plateia.u.alfa.value = 1
        plateia.u.tempo.value = relogio
      }
    } else plateia.malha.visible = false

    // crachá
    const d = LONGE.cracha
    const alvo = empurrao * 0.5 + olhar.x * 0.05 + Math.sin(relogio * 1.15) * 0.035
    mola.v += ((alvo - mola.a) * 26 - mola.v * 2.6) * dt
    mola.a += mola.v * dt
    const alvoRy = -0.22 + olhar.x * 0.35 + Math.sin(relogio * 0.62) * 0.16 + empurrao * 0.5
    mola.vry += ((alvoRy - mola.ry) * 14 - mola.vry * 2.4) * dt
    mola.ry += mola.vry * dt
    empurrao *= Math.pow(0.02, dt)
    const voltando = e.cracha.depois > 0.5
    cracha.visible = Boolean(pronto.cracha) && (voltando ? e.cracha.volta > 0.001 : e.cracha.fora < 0.999)
    fitas.forEach((f) => { f.malha.visible = cracha.visible })
    if (cracha.visible) {
      const alt = medida.cracha
      const r = voltando ? medida.volta : medida.repouso
      const topoPx = voltando
        ? mistura(-h * 0.9, r.topo, e.cracha.volta)
        : r.topo + e.cracha.fora * h * 1.15
      const alturaPx = r.alt * (voltando ? 1 : 1 + e.cracha.fora * 0.6)
      // mais perto da câmera quanto maior ele fica na tela
      const z = (medida.cracha / H(d)) * h / alturaPx
      const k = porPx(d * z)
      cracha.scale.setScalar(alt)
      cracha.position.set((r.x - w / 2) * k, (h / 2 - topoPx) * k, -d * z)
      const meio = cracha.position.x
      cracha.position.x += Math.sin(mola.a) * alt * 0.5
      cracha.rotation.set(e.cracha.rx + Math.abs(empurrao) * 0.1, mola.ry + e.cracha.ry, mola.a)
      cracha.updateMatrixWorld()
      argolaNoMundo.set(0, 0.115, 0.012).applyMatrix4(cracha.matrixWorld)
      topo.set(meio + (r.puxa || 0) * W(d * z), cracha.position.y + H(d * z) * 0.95, cracha.position.z)
      fitas.forEach((f) => desenharFita(f, relogio, alt * 0.034))
    }

    // sem tinta em cena, basta ter limpado uma vez
    if (e.tinta.forca > 0 || tintaAntes > 0) fundo?.pintar(relogio, e.tinta)
    tintaAntes = e.tinta.forca
    renderer.render(cena, camera)
  }

  return {
    estado, medir, pintar, mirar, empurrar, carregarTudo,
    soltar() {
      vivo = false
      fundo?.soltar()
      descartar.forEach((o) => o.dispose())
      renderer.dispose()
    },
  }
}
